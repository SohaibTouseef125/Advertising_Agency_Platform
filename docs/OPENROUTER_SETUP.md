# OpenRouter AI Integration - Complete Guide

## What is OpenRouter?

OpenRouter ek **unified AI API gateway** hai jo multiple AI models ko support karta hai including **FREE models**! No credit card required for free tier.

### ✅ Benefits:
- **FREE Models Available** - No payment needed
- **Multiple Models** - Mistral, Llama, Gemma, aur bahut kuch
- **OpenAI Compatible** - Easy integration
- **No Rate Limits** on free tier
- **Simple Setup** - Just one API key

---

## Step 1: Get Your Free OpenRouter API Key

### Visit: https://openrouter.ai/

1. **Sign Up** (Free account)
   - Go to: https://openrouter.ai/signup
   - Use Google/GitHub/Email
   - No credit card required!

2. **Get API Key**
   - Go to: https://openrouter.ai/keys
   - Click "Create Key"
   - Copy your key (starts with `sk-or-`)

3. **Free Models Available:**
   - `mistralai/mistral-7b-instruct:free` ✅ Recommended
   - `meta-llama/llama-3-8b-instruct:free`
   - `google/gemma-7b-it:free`
   - `openchat/openchat-7b:free`
   - `huggingfaceh4/zephyr-7b-beta:free`

---

## Step 2: Configure Backend

### Edit `backend/.env` file:

```env
# AI Integration - OpenRouter (Free)
OPENROUTER_API_KEY=sk-or-v1-your-actual-key-here

# Choose a free model
AI_MODEL=mistralai/mistral-7b-instruct:free

# Provider
AI_PROVIDER=openrouter
```

### Available Free Models:

```env
# Option 1: Mistral (Best overall)
AI_MODEL=mistralai/mistral-7b-instruct:free

# Option 2: Llama 3 (Good for creative)
AI_MODEL=meta-llama/llama-3-8b-instruct:free

# Option 3: Gemma (Fast responses)
AI_MODEL=google/gemma-7b-it:free

# Option 4: OpenChat (Good for technical)
AI_MODEL=openchat/openchat-7b:free
```

---

## Step 3: Test Integration

### Test Health Endpoint:
```bash
curl http://localhost:5000/generate/health
```

**Response:**
```json
{
  "status": "OK",
  "provider": "openrouter",
  "model": "mistralai/mistral-7b-instruct:free",
  "apiKeyConfigured": true,
  "availableFreeModels": [
    "mistralai/mistral-7b-instruct:free",
    "meta-llama/llama-3-8b-instruct:free",
    "google/gemma-7b-it:free",
    "openchat/openchat-7b:free"
  ]
}
```

### Test Creative Brief Generation:
```bash
curl -X POST http://localhost:5000/generate/brief \
  -H "Content-Type: application/json" \
  -d '{
    "clientName": "TechFlow Analytics",
    "industry": "Technology",
    "objective": "Lead Generation",
    "targetAudience": "CTOs and Data Analysts",
    "budget": 75000,
    "tone": "Professional",
    "colors": "Blue, White, Gray"
  }'
```

### Test Copy Generation:
```bash
curl -X POST http://localhost:5000/generate/copy \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Write a compelling product description for a new AI analytics platform",
    "tone": "Professional",
    "targetAudience": "Enterprise decision makers"
  }'
```

### Test Social Media Post:
```bash
curl -X POST http://localhost:5000/generate/social \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "LinkedIn",
    "topic": "New AI-powered analytics feature launch",
    "tone": "Professional",
    "includeHashtags": true
  }'
```

### Test Hashtag Generation:
```bash
curl -X POST http://localhost:5000/generate/hashtags \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "AI analytics platform",
    "industry": "Technology",
    "count": 20
  }'
```

---

## Step 4: Use in Frontend

### Creative Brief Builder:
1. Go to http://localhost:3000/creative-brief
2. Fill out the 4-step form
3. Click "Generate AI Creative Brief"
4. Watch the magic! ✨

### Without API Key:
- App uses **mock responses** (still works!)
- Shows warning banner
- All features functional

### With API Key:
- **Real AI-generated content**
- Professional quality briefs
- Actual copy, social posts, hashtags

---

## AI Endpoints Available:

| Endpoint | Description | Method |
|----------|-------------|--------|
| `/generate/health` | Check AI status | GET |
| `/generate/brief` | Creative brief generation | POST |
| `/generate/copy` | Ad copy generation | POST |
| `/generate/social` | Social media posts | POST |
| `/generate/hashtags` | Hashtag generation | POST |

---

## Error Handling:

### If API Key Missing:
```json
{
  "requestId": "uuid",
  "brief": "...mock content...",
  "provider": "mock",
  "note": "Add OPENROUTER_API_KEY to .env for real AI generation"
}
```

### If API Key Invalid:
```json
{
  "error": "OpenRouter API error: 401 - Invalid API key",
  "requestId": "uuid"
}
```

### Success Response:
```json
{
  "requestId": "uuid",
  "brief": "...AI-generated content...",
  "metadata": {
    "clientName": "TechFlow",
    "industry": "Technology",
    "generatedAt": "2024-01-15T10:30:00Z",
    "provider": "openrouter",
    "model": "mistralai/mistral-7b-instruct:free",
    "usage": {
      "prompt_tokens": 150,
      "completion_tokens": 800,
      "total_tokens": 950
    }
  }
}
```

---

## Pricing:

### Free Tier:
- ✅ Multiple free models
- ✅ No rate limits
- ✅ No credit card required
- ✅ Unlimited requests

### Paid Models (Optional):
- GPT-4, Claude 3, etc.
- Pay per token
- Very cheap ($0.001-0.01 per request)

---

## Comparison: OpenRouter vs Direct APIs

| Feature | OpenRouter | OpenAI | Anthropic |
|---------|-----------|--------|-----------|
| Free Models | ✅ Yes | ❌ No | ❌ No |
| Multiple Models | ✅ Yes | ❌ Only GPT | ❌ Only Claude |
| Credit Card | ❌ Not needed | ✅ Required | ✅ Required |
| Free Tier | ✅ Generous | ❌ Trial only | ❌ Trial only |
| API Compatibility | ✅ OpenAI-like | ✅ Native | ❌ Different |

---

## Troubleshooting:

### "OPENROUTER_API_KEY not configured"
- Add key to `backend/.env`
- Restart backend server
- Check: `echo $OPENROUTER_API_KEY`

### "Model not found"
- Use free model: `mistralai/mistral-7b-instruct:free`
- Check available models: https://openrouter.ai/models

### Slow responses
- Free models may be slower during peak hours
- Try different free model
- Check OpenRouter status page

---

## Complete Setup Checklist:

- [ ] Sign up at OpenRouter (https://openrouter.ai/signup)
- [ ] Create API key (https://openrouter.ai/keys)
- [ ] Copy key to `backend/.env`
- [ ] Set `AI_MODEL` to free model
- [ ] Restart backend server
- [ ] Test `/generate/health` endpoint
- [ ] Try Creative Brief Builder
- [ ] Test copy generation
- [ ] Test social media posts
- [ ] Test hashtags

---

**Enjoy your FREE AI-powered advertising platform! 🚀**

Get started: https://openrouter.ai/signup
