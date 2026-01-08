export const email_regex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

export const code_regex = /^\d{4}$/;

export const email_validation_not_required = {
    pattern: {
        value: email_regex,
        message: 'Invalid email address',
    },
    maxLength: {
        value: 200,
        message: 'email is too long',
    },
};
export const email_validation_required = {
    required: 'Email is required',
    pattern: {
        value: email_regex,
        message: 'Invalid email address',
    },
    maxLength: {
        value: 200,
        message: 'email is too long',
    },
};
export const number_validation_required = {
    required: 'This field is required',
    pattern: {
        value: /^(?!.*e|E)[0-9]+(\.[0-9]+)?$/, // Allows only pure numbers and decimals, disallows 'e'
        message: 'Only digits are allowed',
    },
    setValueAs: Number,
    validate: (value) => value >= 1 || 'must be number greater than 0',
};
export const number_validation_not_required = {
    // required: "This field is required",
    pattern: {
        value: /^(?!.*e|E)[0-9]+(\.[0-9]+)?$/, // Allows only pure numbers and decimals, disallows 'e'
        message: 'Only digits are allowed',
    },
    setValueAs: Number,
    // validate: (value) => value >= 1 || "must be greater than 0",
};

export const number_validation_no_float = {
    // required: false,
    pattern: {
        value: /^(?!.*e|E)[0-9]+(\.[0-9]+)?$/, // Allows only pure numbers and decimals, disallows 'e'
        message: 'Only digits are allowed',
    },
    setValueAs: Number,
    // validate: (value) => value >= 1 || "must be greater than 0",
};

export const number_validation_required_no_decimal_point = {
    required: 'This field is required',

    pattern: {
        value: /^(?!.*e|E)[0-9]+(\.[0-9]+)?$/, // Allows only pure numbers and decimals, disallows 'e'
        message: 'Only digits are allowed',
    },
    setValueAs: (value) => parseInt(value, 10), // Ensures it's an integer
    validate: (value) => {
        if (isNaN(value)) {
            return 'Must be a valid number';
        }
        if (value < 1) {
            return 'Must be greater than 0';
        }
        if (!Number.isInteger(Number(value))) {
            return 'No decimal points allowed';
        }
        if (String(value).length > 12) {
            return 'Cannot exceed 12 digits';
        }
        return true;
    },
};
