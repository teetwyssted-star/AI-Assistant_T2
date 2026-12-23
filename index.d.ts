type GenerateImage = {
    url: string;
    prompt: string;
}

type Workspace = {
    pending: boolean;
    error: string;
    image: GenerateImage | null;
    send: (prompt: string) => Promise<void>
}