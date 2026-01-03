const getEnvVars = () => {
  return {
    API_URL: process.env.EXPO_PUBLIC_API_URL,
    CLIENT_ID: process.env.EXPO_PUBLIC_CLIENT_ID,
    WEBSITE_URL: process.env.EXPO_PUBLIC_WEBSITE_URL,
    LOGO_PATH: process.env.EXPO_PUBLIC_LOGO_PATH,
    LOGO_WHITE: process.env.EXPO_PUBLIC_LOGO_WHITE,
  };
};

export default getEnvVars;
