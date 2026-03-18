import { HfInference } from '@huggingface/inference'

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page
`

export async function getRecipeFromGithub(ingredientsArr) {
    const ingredientsString = ingredientsArr.join(", ")
    try {

        
        const response = await fetch(
            "https://models.inference.ai.azure.com/chat/completions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`
                },
                body: JSON.stringify({
                    model: "gpt-4o-mini",
                    messages: [
                        { role: "system", content: SYSTEM_PROMPT },
                        { role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!` }
                    ],
                    max_tokens: 1024
                })
            }
        )
        const data = await response.json()
        return data.choices[0].message.content
    } catch (err) {
        console.error(err.message)
    }
}