"use client";

import { useState } from "react";

const initialFields = {
  목적: "",
  컨텍스트: "",
  역할: "",
  입력 예시: "",
  출력 포맷: "",
  제약조건: "",
};

export default function PromptForm() {
  const [fields, setFields] = useState(initialFields);

  // 폼 데이터 변화 핸들러
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields({ ...fields, [e.target.name]: e.target.value });
  };

  // 생성된 프롬프트 미리보기
  const preview = `
[역할]
${fields.역할}

[목적]
${fields.목적}

[컨텍스트]
${fields.컨텍스트}

[입력 예시]
${fields.입력예시}

[제약조건]
${fields.제약조건}

[출력 포맷]
${fields.출력포맷}
  `.trim();

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">프롬프트 전문가 양식 생성기</h1>
      <form className="space-y-4 mb-8">
        <div>
          <label className="block font-semibold">역할</label>
          <input name="역할" value={fields.역할} onChange={handleChange} className="w-full border rounded px-3 py-2" placeholder="(예: 지식 기반 AI 전문가)" />
        </div>
        <div>
          <label className="block font-semibold">목적</label>
          <input name="목적" value={fields.목적} onChange={handleChange} className="w-full border rounded px-3 py-2" placeholder="이 프롬프트로 하려는 일" />
        </div>
        <div>
          <label className="block font-semibold">컨텍스트</label>
          <textarea name="컨텍스트" value={fields.컨텍스트} onChange={handleChange} className="w-full border rounded px-3 py-2" rows={2} placeholder="(필요한 정보, 상황 등)" />
        </div>
        <div>
          <label className="block font-semibold">입력 예시</label>
          <textarea name="입력 예시" value={fields.입력 예시} onChange={handleChange} className="w-full border rounded px-3 py-2" rows={2} placeholder="(예시 입력)" />
        </div>
        <div>
          <label className="block font-semibold">출력 포맷</label>
          <input name="출력 포맷" value={fields.출력 포맷} onChange={handleChange} className="w-full border rounded px-3 py-2" placeholder="(예: 표, JSON 등)" />
        </div>
        <div>
          <label className="block font-semibold">제약조건</label>
          <input name="제약조건" value={fields.제약조건} onChange={handleChange} className="w-full border rounded px-3 py-2" placeholder="(예: 200자 이내, 전문용어 금지 등)" />
        </div>
      </form>
      <div>
        <h2 className="text-xl font-bold mb-2">프롬프트 미리보기</h2>
        <pre className="bg-gray-100 p-4 rounded border">{preview}</pre>
      </div>
    </div>
  );
}
