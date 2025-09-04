const env = {
    appwrite: {
        endpoint: process.env.NEXT_PUBLIC_APPWRITE_HOST_URL,
        projecId: process.env.NEXT_PUBLIC_PROJECT_ID,
        apiKey: process.env.APPWRITE_PRIVATE_KEY
    }
}

export default env