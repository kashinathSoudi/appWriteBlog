const requiredValue = (key, value) => {
    if (typeof value !== 'string' || !value.trim()) {
        throw new Error(`Missing required environment variable: ${key}`)
    }
    return value.trim()
}

const bucketId = import.meta.env.VITE_APPWRITE_BUCKET_ID
    || import.meta.env.VITE_APPERITE_BUCKET_ID

const config = {
    appwriteUrl: requiredValue('VITE_APPWRITE_URL', import.meta.env.VITE_APPWRITE_URL),
    appwriteProjectId: requiredValue('VITE_APPWRITE_PROJECT_ID', import.meta.env.VITE_APPWRITE_PROJECT_ID),
    appwriteDataBaseId: requiredValue('VITE_APPWRITE_DATABASE_ID', import.meta.env.VITE_APPWRITE_DATABASE_ID),
    appwriteCollectionId: requiredValue('VITE_APPWRITE_COLLECTION_ID', import.meta.env.VITE_APPWRITE_COLLECTION_ID),
    appwriteBucketId: requiredValue('VITE_APPWRITE_BUCKET_ID', bucketId),
    realTimeEditorId: import.meta.env.VITE_REAL_TIME_EDITOR_ID || '',
}

export default config