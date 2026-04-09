import { useState } from "react";

const useCustomInputField = (defaultValue) => {
    const [fieldValue, setFieldValue] = useState(defaultValue);

    const handleFieldChange = e => {
        e.preventDefault();
        setFieldValue(e.target.value)
    }
    return [fieldValue, handleFieldChange]
}

export default useCustomInputField;