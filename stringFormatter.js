const cleanText = (text) => {
    return text.trim();
}

const capitalize = (text) => {
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

const formatDisplayName = (firstName, lastName) => {
    const cleanFirstName = cleanText(firstName);
    const cleanLastName = cleanText(lastName);
    return `${capitalize(cleanFirstName)} ${capitalize(cleanLastName)}`;
}

console.log(formatDisplayName('  ava', 'STONE  '));
console.log(formatDisplayName('nOAh', '  kim'));
console.log(formatDisplayName('  mINA  ', 'pATEL'));