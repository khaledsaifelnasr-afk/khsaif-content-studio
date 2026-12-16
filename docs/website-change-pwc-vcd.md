# Website change: name PwC's Academy on the VAT diploma

Prepared 16 Dec 2026 in the Content Studio session, for the `khsaif Website` folder (website changes are made there, under its own rules). Approved by Khaled on 16 Dec 2026; to be applied from the `khsaif Website` folder. Nothing below has been applied to the website yet.

**Check first:** copy the issuer's name exactly as printed on the certificate. The text below assumes "PwC's Academy"; change it if the certificate says otherwise.

## 1. About page, "Credentials you can verify" (EN / AR / RU)

| Lang | Now | Proposed |
|---|---|---|
| EN | **UAE VAT Compliance Diploma holder** VCD 2022 cohort; final exam passed April 2023. | **UAE VAT Compliance Diploma, PwC's Academy** VCD 2022 cohort; final exam passed April 2023. |
| AR | **حاصل على دبلوم الامتثال لضريبة القيمة المضافة في الإمارات (VCD)** دفعة 2022؛ اجتياز الاختبار النهائي في أبريل 2023. | **دبلوم الامتثال لضريبة القيمة المضافة في الإمارات (VCD) من PwC's Academy** دفعة 2022؛ اجتياز الاختبار النهائي في أبريل 2023. |
| RU | **Обладатель диплома UAE VAT Compliance Diploma** Набор VCD 2022 года; итоговый экзамен сдан в апреле 2023 года. | **UAE VAT Compliance Diploma, PwC's Academy** Набор VCD 2022 года; итоговый экзамен сдан в апреле 2023 года. |

Optional: add the certificate image next to it, as for the ACCA / EAAA certificates (`assets/img/pwc-vat-compliance-diploma.webp`, alt text "UAE VAT Compliance Diploma certificate, PwC's Academy (2023)").

## 2. Homepage credential strip (all three languages)

The strip shows "12+ years in audit and accounting" twice: once in the stats row and again as the fourth credential card. Replace the duplicate card with the diploma (46 Von Restorff and E8: a repeated item adds nothing; 70 Authority: a recognised issuer name is a stronger trust marker).

| Lang | Now (4th card) | Proposed |
|---|---|---|
| EN | **12+ years** in audit and accounting | **PwC's Academy** UAE VAT Compliance Diploma |
| AR | أكثر من 12 عاماً في التدقيق والمحاسبة | **PwC's Academy** دبلوم الامتثال لضريبة القيمة المضافة |
| RU | 12+ лет в аудите и учёте | **PwC's Academy** UAE VAT Compliance Diploma |

## 3. Structured data (JSON-LD, `#person` → `hasCredential`)

```json
{"@type":"EducationalOccupationalCredential","credentialCategory":"Diploma","name":"UAE VAT Compliance Diploma (VCD), PwC's Academy","recognizedBy":{"@type":"Organization","name":"PwC's Academy"}}
```

## 4. Wording rule

Say the diploma was earned from PwC's Academy. Do not write "PwC certified", "PwC-approved" or anything that suggests PwC endorses the services or that Khaled works for PwC.
