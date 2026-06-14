function capitalize(string) {
    return string[0].toUpperCase() + string.slice(1).toLowerCase()
}

function reverseString(string) {
    return string.split("").toReversed().join("")
}



export {capitalize,reverseString}