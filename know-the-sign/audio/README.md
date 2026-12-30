# Audio Narration Files – Know the Sign

## Why this folder exists
SRS §2.5 explicitly bans Text-to-Speech (TTS) for v1.0.
All audio must be recorded by **native speakers** of each language.

The app looks for files in this folder using the pattern:
```
audio/<id>_<lang>.mp3
```
If a file is missing the app falls back to the browser's built-in TTS
(acceptable for development, not for production deployment).

---

## Naming convention

| File name              | Content                                      | Language    |
|------------------------|----------------------------------------------|-------------|
| `q1_en.mp3`            | Question 1 text                              | English     |
| `q1_ar.mp3`            | Question 1 text                              | Arabic      |
| `q1_jub.mp3`           | Question 1 text                              | Juba Arabic |
| `q2_en.mp3` … `q7_en.mp3` | Questions 2–7                            | English     |
| `q2_ar.mp3` … `q7_ar.mp3` | Questions 2–7                            | Arabic      |
| `q2_jub.mp3` … `q7_jub.mp3` | Questions 2–7                          | Juba Arabic |
| `result_g_en.mp3`      | Green result message                         | English     |
| `result_g_ar.mp3`      | Green result message                         | Arabic      |
| `result_g_jub.mp3`     | Green result message                         | Juba Arabic |
| `result_y_en.mp3`      | Yellow result message                        | English     |
| `result_y_ar.mp3`      | Yellow result message                        | Arabic      |
| `result_y_jub.mp3`     | Yellow result message                        | Juba Arabic |
| `result_r_en.mp3`      | Red result message                           | English     |
| `result_r_ar.mp3`      | Red result message                           | Arabic      |
| `result_r_jub.mp3`     | Red result message                           | Juba Arabic |

**Total: 30 files** (7 questions × 3 languages + 3 results × 3 languages)

---

## Scripts to record (English)

### Questions
| ID  | Script |
|-----|--------|
| q1  | Are you soaking through a pad or cloth every hour for 2 hours or more? |
| q2  | Have you fainted, or do you feel very weak or dizzy? |
| q3  | Do you have a fever AND discharge that smells bad? |
| q4  | Has your bleeding lasted more than 7 days? |
| q5  | Have you had no period for 3 months or more? |
| q6  | Is the pain so bad you cannot do your normal activities? |
| q7  | Are you bleeding between your periods, not during your normal period? |

### Results
| ID       | Script |
|----------|--------|
| result_g | No warning sign found. Your answers do not show a warning sign. If you are worried, talk to a health worker or a trusted adult. |
| result_y | Talk to a health worker soon. Some of your answers need attention. Please visit a health worker or clinic in the next few days. |
| result_r | Get help today. Some of your answers can be serious. Go to the nearest health facility or find a health worker today. Ask a trusted adult to go with you. |

---

## Recording requirements
- Format: MP3, mono, 44.1 kHz, 64 kbps (keeps file size small for 2G networks)
- Maximum file size per clip: ~150 KB
- Juba Arabic: must be recorded by a native Juba Arabic speaker
  (contact UNFPA South Sudan community language consultants – SRS §2.7)
- Avoid background noise; record in a quiet room
- Speak clearly and at a moderate pace suitable for adolescent listeners

---

## Recommended free tools
- **Audacity** (desktop) – free, export as MP3 with LAME encoder
- **Voice Recorder** app on Android – record then transfer via USB
- **Amazon S3** – upload final files to S3 and update the service worker
  cache list in `sw.js` once all files are ready
