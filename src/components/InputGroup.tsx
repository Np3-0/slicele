interface InputGroupProps {
    name: string;
    labelTitle?: string
    classNameInput?: string;
    classNameLabel?: string;
    disabled?: boolean;
    required?: boolean;
    placeholder?: string;
    onUpdate?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    type: string;
    value: string | number | readonly string[] | undefined;
}

export default function InputGroup({name, classNameInput = "", classNameLabel = "", disabled = false, required = true, placeholder = "type here!", onUpdate, type, value, labelTitle=name} : InputGroupProps) {
    return (
        <>
            <label htmlFor={name} className={`text-silver text-xl ${classNameLabel}`}>{labelTitle ? labelTitle : name}</label>
            <input 
                type={type}
                id={name}
                name={name}
                placeholder={placeholder}
                required={required}
                disabled={disabled}
                className={`${disabled ? "bg-carbon/80" : "bg-carbon"} text-paprika py-3 px-6 rounded-lg ${classNameInput}`}
                onChange={onUpdate}
                value={value}
            />
        </>
    )
}
