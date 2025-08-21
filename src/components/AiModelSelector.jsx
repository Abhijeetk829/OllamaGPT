export default function AiModelselector() {

    const models = [
        {
            name: "DeepSeek R1",
            value: "deepseek-r1:1.5b",
            enabled: true,
            running: true
        },
        {
            name: "Gemma 3",
            value: "gemma3:1b",
            enabled: false,
            running: false
        },
        {
            name: "Llama 3.1",
            value: "llama3.1:8b",
            enabled: false,
            running: false
        },
        {
            name: "Mistral",
            value: "mistral",
            enabled: false,
            running: false
        },
    ]

    const ModelDropdown = models.map(e => {
        return (
            <option className="ai-model-option" key={e.value} value={e.value} disabled={!e.enabled}>{e.name}</option>
        )
    })

    return (
        <select className="ai-model-selector" name="ai-model" id="aiModel">
            {ModelDropdown}
        </select>
    )
}