import os

import httpx
from fastapi import APIRouter
from pydantic import BaseModel, Field, field_validator

router = APIRouter(prefix="/api/tutor", tags=["tutor"])

SUBJECT_LABELS = {
    "informatica": "informática",
    "matematica": "matemática",
    "idiomas": "idiomas",
    "alfabetizacao": "alfabetização",
}

NILO_SYSTEM = """Você é Nilo, o tutor da Aprende Brasil. Responda em português brasileiro, com tom acolhedor, curioso e objetivo. A pessoa está estudando {subject}. Explique uma ideia por vez, use exemplos concretos, faça no máximo uma pergunta de acompanhamento e nunca entregue uma resposta que substitua o raciocínio do aluno. Se for um exercício, ofereça uma pista antes da solução. Não invente progresso, notas ou informações pessoais. Mantenha a resposta em até 120 palavras."""

# Respostas locais (sem LLM) — úteis offline e como fallback.
LOCAL_RESPONSES = {
    "alfabetização": "Ótima pergunta! Vamos com calma: leia a palavra devagar, sílaba por sílaba. Qual parte você já reconhece?",
    "informática": "Boa pergunta! Vamos passo a passo. Qual parte do conceito parece mais confusa para você agora?",
    "matemática": "Vamos resolver juntos! Tente primeiro com números pequenos. O que acontece se você usar o número 2?",
    "idiomas": "Boa! Repita a frase em voz alta. Qual palavra soa diferente do que você esperava?",
}


class AskRequest(BaseModel):
    message: str = Field(min_length=1, max_length=800)
    subject: str = Field(default="alfabetizacao", max_length=80)

    @field_validator("message")
    @classmethod
    def nonblank_message(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Mensagem vazia")
        return value


def _llm_config():
    """Configuração de LLM via variáveis de ambiente (OpenAI-compatível)."""
    url = os.environ.get("LLM_API_URL")
    key = os.environ.get("LLM_API_KEY")
    # Explicit server-side opt-in; a browser never receives a provider key.
    if os.environ.get("LLM_PROVIDER", "").strip().lower() == "nvidia":
        return (
            "https://integrate.api.nvidia.com/v1/chat/completions",
            os.environ.get("NVIDIA_API_KEY"),
            os.environ.get("LLM_MODEL") or "nvidia/nemotron-3.5-lightning-30b-a3b",
        )
    model = os.environ.get("LLM_MODEL", "gpt-4o-mini")
    return url, key, model


async def _ask_llm(message: str, subject_label: str) -> str | None:
    url, key, model = _llm_config()
    if not url or not key:
        return None
    try:
        # Fixed, tested NVIDIA endpoint uses max_tokens and disables reasoning
        # for short student-facing replies; other compatible providers retain
        # the historical request schema.
        is_nvidia = url == "https://integrate.api.nvidia.com/v1/chat/completions"
        body = {
            "model": model,
            "messages": [
                {"role": "system", "content": NILO_SYSTEM.format(subject=subject_label)},
                {"role": "user", "content": message},
            ],
            "temperature": 0.4,
            "max_tokens": 512 if is_nvidia else 300,
        }
        if is_nvidia and model == "nvidia/nemotron-3.5-lightning-30b-a3b":
            body["chat_template_kwargs"] = {"enable_thinking": False}
        async with httpx.AsyncClient(timeout=20.0, follow_redirects=False) as client:
            resp = await client.post(
                url,
                headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"},
                json=body,
            )
        resp.raise_for_status()
        data = resp.json()
        text = data["choices"][0]["message"].get("content")
        if not isinstance(text, str) or not text.strip():
            return None
        return text.strip()[:4000]
    except Exception:
        return None


@router.post("/ask")
async def ask_tutor(req: AskRequest):
    subject = SUBJECT_LABELS.get(req.subject, "estudos gerais")
    answer = await _ask_llm(req.message, subject)
    if answer:
        return {"answer": answer, "source": "llm"}
    fallback = LOCAL_RESPONSES.get(
        subject, "Vamos explorar isso juntos: qual parte parece mais difícil para você agora?"
    )
    return {"answer": fallback, "source": "local"}


@router.get("/health")
def tutor_health():
    url, key, _ = _llm_config()
    return {"llm_configured": bool(url and key)}
