# Resume AI - API Documentation

## Overview

The Resume AI application includes an intelligent API endpoint for analyzing resumes using AI-powered language models.

---

## API Endpoints

### Extract Resume `/api/extract-resume`

**Method**: `POST`

**Purpose**: Analyzes resume text and generates insights, recommendations, and optimized content.

#### Request

```typescript
POST /api/extract-resume
Content-Type: application/json

{
  "resumeText": "string (required)"
}
```

**Parameters**:
- `resumeText` (string, required) - The plain text content of the resume to analyze

**Example Request**:
```bash
curl -X POST http://localhost:3000/api/extract-resume \
  -H "Content-Type: application/json" \
  -d '{
    "resumeText": "John Doe\nSan Francisco, CA\nProducts Designer\n\nExperience:\nSenior Product Designer at TechCorp (2021-Present)\n- Led design of customer dashboard used by 500K+ users\n- Increased conversion by 34% through UX optimization"
  }'
```

#### Response (Success)

**Status**: `200 OK`

```typescript
{
  "success": true,
  "analysis": "string",
  "usage": {
    "inputTokens": number,
    "outputTokens": number
  }
}
```

**Response Fields**:
- `success` (boolean) - Whether the analysis was successful
- `analysis` (string) - The AI-generated analysis and insights
- `usage` (object)
  - `inputTokens` (number) - Tokens used for input
  - `outputTokens` (number) - Tokens used for output

**Example Response**:
```json
{
  "success": true,
  "analysis": "PERSONAL INFORMATION:\nName: John Doe\nLocation: San Francisco, CA\nTitle: Product Designer\n\nEXPERIENCE SUMMARY:\n- Currently: Senior Product Designer at TechCorp (2021-Present)\n- Key Achievement: Led design of customer dashboard with 500K+ users\n- Impact: Increased conversion by 34% through UX optimization\n\nKEY STRENGTHS:\n1. Product Design Leadership\n2. User Experience Optimization\n3. Data-Driven Decision Making\n4. Large-Scale Project Management\n\nLINKEDIN POST SUGGESTION:\n'Excited to announce that our recent UX optimization increased conversion by 34%! Leading product design at @TechCorp, I've learned that understanding user needs deeply is key to creating impactful solutions. The journey from concept to 500K+ users has been incredible. #ProductDesign #UX'\n\nRECOMMENDATIONS:\n1. Quantify more achievements with specific metrics\n2. Add specific design tools and methodologies used\n3. Include customer/team collaboration examples\n4. Highlight cross-functional work (engineering, marketing, etc.)",
  "usage": {
    "inputTokens": 356,
    "outputTokens": 487
  }
}
```

#### Response (Error - Bad Request)

**Status**: `400 Bad Request`

```json
{
  "error": "Resume text is required"
}
```

#### Response (Error - Server Error)

**Status**: `500 Internal Server Error`

```json
{
  "error": "Failed to process resume",
  "details": "Error message describing what went wrong"
}
```

---

## Error Handling

### Error Codes

| Code | Error | Description |
|------|-------|-------------|
| 400 | Bad Request | Missing required `resumeText` parameter |
| 500 | Server Error | AI processing failed or API error |

### Common Errors

**Missing Resume Text**:
```json
{
  "error": "Resume text is required",
  "status": 400
}
```

**AI Processing Error**:
```json
{
  "error": "Failed to process resume",
  "details": "Rate limit exceeded. Please try again later.",
  "status": 500
}
```

---

## Client Integration

### Using with AIResumeAnalyzer Component

The `AIResumeAnalyzer` component handles all API interactions:

```typescript
// In components/ai-resume-analyzer.tsx
const response = await fetch('/api/extract-resume', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ resumeText: fileText }),
});

const data = await response.json();
setResult(data);
```

### Manual API Usage

```typescript
async function analyzeResume(resumeText: string) {
  try {
    const response = await fetch('/api/extract-resume', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resumeText }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.success) {
      console.log('Analysis:', data.analysis);
      console.log('Tokens used:', data.usage);
    } else {
      console.error('Analysis failed:', data.error);
    }
  } catch (error) {
    console.error('API request failed:', error);
  }
}
```

---

## Rate Limiting

The API respects OpenAI's rate limits. If you exceed rate limits:

- **Response**: 429 Too Many Requests
- **Retry**: Wait before sending another request
- **Headers**: Include `Retry-After` information

---

## Authentication

Currently, the API uses environment variables for OpenAI authentication:

```
OPENAI_API_KEY=sk-...
```

For production deployments, consider:
- Adding API key authentication
- Implementing request signing
- Using JWT tokens
- Setting up API gateway with rate limiting

---

## Performance

### Response Times

- **Fast**: < 2 seconds (simple resumes)
- **Normal**: 2-5 seconds (standard resumes)
- **Slow**: 5-15 seconds (complex resumes with extensive history)

### Optimization Tips

1. **Remove Formatting**: Plain text is processed faster than formatted text
2. **Shorten Content**: Trim unnecessary details
3. **Use Specific Format**: Structure like "Job Title at Company (Year-Year)\nAchievements"

### Token Usage

Typical token consumption:
- **Input**: 200-400 tokens
- **Output**: 300-600 tokens
- **Total**: 500-1000 tokens per request

---

## Security Considerations

### Data Privacy

- ✅ No data storage: Files processed in memory
- ✅ Encryption: HTTPS transport layer
- ✅ No logging: Resume content not logged
- ✅ Temporary: Data deleted after processing

### Best Practices

1. **HTTPS Only**: Always use HTTPS in production
2. **Input Validation**: Server validates file types and sizes
3. **Rate Limiting**: Implement per-user rate limits
4. **Monitoring**: Log API errors for debugging
5. **Secrets**: Keep `OPENAI_API_KEY` in environment variables

---

## Troubleshooting

### Issue: "Resume text is required"

**Cause**: `resumeText` parameter is missing or empty

**Solution**: Ensure resume text is extracted and passed to the API

```typescript
// ✅ Correct
const response = await fetch('/api/extract-resume', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ resumeText: "John Doe..." }),
});

// ❌ Incorrect
const response = await fetch('/api/extract-resume', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ resumeText: "" }), // Empty!
});
```

### Issue: "Failed to process resume"

**Cause**: OpenAI API error, rate limit, or network issue

**Solution**:
1. Check `OPENAI_API_KEY` is set correctly
2. Verify API quota in OpenAI dashboard
3. Check network connectivity
4. Retry with exponential backoff

```typescript
async function analyzeWithRetry(resumeText: string, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch('/api/extract-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText }),
      });
      
      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      console.error(`Attempt ${i + 1} failed:`, error);
      if (i < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, i)));
      }
    }
  }
  throw new Error('Failed to analyze resume after retries');
}
```

### Issue: Timeout (Processing takes > 30 seconds)

**Cause**: Large resume file or API overload

**Solution**:
1. Shorten resume content
2. Implement client-side timeout
3. Queue requests for later processing

---

## Future Enhancements

### Planned Features

- [ ] Batch processing API
- [ ] Webhook support for async processing
- [ ] PDF/DOCX parsing (currently text only)
- [ ] LinkedIn profile integration
- [ ] Interview question generation
- [ ] Job matching API
- [ ] Salary negotiation guidance

### API Roadmap

- v2: File upload support (PDF/DOCX)
- v3: Batch processing
- v4: Real-time streaming analysis
- v5: Custom model fine-tuning

---

## Support & Feedback

For API issues or feature requests:
1. Check `/IMPLEMENTATION_SUMMARY.md` for implementation details
2. Review error handling in the route
3. Check OpenAI API documentation
4. File issues with error messages and stack traces

---

## Changelog

### v1.0.0 (Initial Release)
- Basic resume analysis endpoint
- OpenAI GPT-4 Turbo integration
- Text extraction and insights
- LinkedIn post generation
- Error handling

---

Last Updated: January 2026
