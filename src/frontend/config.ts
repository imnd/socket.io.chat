interface AppConfig {
    serverHost: string
    serverPort: string
}

const config: AppConfig = {
    serverHost: import.meta.env.VITE_SERVER_HOST || 'localhost',
    serverPort: import.meta.env.VITE_SERVER_PORT || '3000',
}

export default config
