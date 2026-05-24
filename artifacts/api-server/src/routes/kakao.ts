import { Router, type IRouter } from "express";
import { KakaoWebhookBody, KakaoWebhookResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/kakao/webhook", (req, res) => {
  const parsed = KakaoWebhookBody.safeParse(req.body);

  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.issues }, "Invalid kakao webhook payload");
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const { userRequest } = parsed.data;
  const utterance = userRequest.utterance.trim();

  req.log.info({ utterance, userId: userRequest.user.id }, "Kakao webhook received");

  const responseText = buildResponse(utterance);

  const response = KakaoWebhookResponse.parse({
    version: "2.0",
    template: {
      outputs: [
        {
          simpleText: {
            text: responseText,
          },
        },
      ],
    },
  });

  res.json(response);
});

function buildResponse(utterance: string): string {
  const lower = utterance.toLowerCase();

  if (lower.includes("안녕") || lower.includes("hello") || lower.includes("hi")) {
    return "안녕하세요! 냉봇입니다. 무엇을 도와드릴까요? 😊";
  }

  if (lower.includes("도움") || lower.includes("help")) {
    return "사용 가능한 명령어:\n- 안녕: 인사하기\n- 도움말: 이 메시지 보기";
  }

  return `"${utterance}"에 대한 답변을 준비 중이에요. 조금만 기다려주세요! 🤖`;
}

export default router;
