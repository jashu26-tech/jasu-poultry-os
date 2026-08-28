/**
 * PoultryOS - API Keys & Integrations Configuration Template
 * 
 * You can inject your API keys either:
 * 1. Inside the PoultryOS Web App via the "⚙️ API Keys & Integrations" button (Recommended, stored securely in localStorage).
 * 2. Or by customizing the default values below.
 */

window.POULTRYOS_ENV_CONFIG = {
  // SMS & WhatsApp Alerts Gateway
  SMS: {
    PROVIDER: 'twilio', // 'twilio' | 'fast2sms' | 'whatsapp_cloud' | 'custom_webhook'
    TWILIO: {
      ACCOUNT_SID: 'AC_your_twilio_account_sid_here',
      AUTH_TOKEN: 'your_twilio_auth_token_here',
      FROM_NUMBER: '+12025550199',
      MESSAGING_SERVICE_SID: 'MG_your_messaging_service_sid'
    },
    FAST2SMS: {
      API_KEY: 'your_fast2sms_api_key_here',
      ROUTE: 'v3',
      SENDER_ID: 'PLTRYOS'
    },
    WHATSAPP: {
      PHONE_NUMBER_ID: 'your_whatsapp_phone_number_id',
      ACCESS_TOKEN: 'your_whatsapp_permanent_or_temp_token',
      BUSINESS_ACCOUNT_ID: 'your_waba_id'
    },
    WEBHOOK: {
      URL: 'https://your-custom-api.com/webhooks/sms',
      SECRET_TOKEN: 'your_webhook_secret'
    }
  },

  // Cloud Database & Backend Synchronization
  DATABASE: {
    PROVIDER: 'firebase', // 'firebase' | 'supabase' | 'rest_custom'
    FIREBASE: {
      API_KEY: 'AIzaSy_your_firebase_web_api_key',
      PROJECT_ID: 'your-firebase-project-id',
      APP_ID: '1:123456789:web:abcdef123456',
      FIRESTORE_URL: 'https://firestore.googleapis.com/v1/projects/your-firebase-project-id'
    },
    SUPABASE: {
      URL: 'https://your-project.supabase.co',
      ANON_KEY: 'your-supabase-anon-or-service-role-key',
      TABLE_PREFIX: 'pos_'
    },
    REST_API: {
      BASE_URL: 'https://api.yourcompany.com/v1',
      BEARER_TOKEN: 'Bearer your_jwt_or_api_key',
      CUSTOM_HEADERS: {
        'X-Enterprise-Tenant': 'apex-agro-ind'
      }
    }
  },

  // AI & External Services Expansion
  AI: {
    GEMINI_API_KEY: 'AIzaSy_your_google_gemini_api_key',
    MODEL: 'gemini-1.5-pro'
  },
  WEATHER: {
    OPENWEATHER_API_KEY: 'your_openweather_api_key',
    UNITS: 'metric'
  },
  MAPS: {
    GOOGLE_MAPS_API_KEY: 'AIzaSy_your_google_maps_key'
  }
};
