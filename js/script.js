const inputEL = document.querySelector("#password")
const upperCaseCheckEl = document.querySelector("#uppercase-check")
const numberCheckEl = document.querySelector("#numbers-check")
const symbolCheckEl = document.querySelector("#symbol-check")
const securityIndicatorBar = document.querySelector("#security-indicator-bar")
let passwordLength = 16


function generatePassword() {
    let chars = "abcdefghjkmnpqrstuvwxyz"

    const upperCaseChars = "ABCDEFGHJKMNPQRSTUVWXYZ"
    const numberChars = "123456789"
    const symbolChars = "?!@&*()[]"


    if (upperCaseCheckEl.checked) {
        chars += upperCaseChars

    }
    if (numberCheckEl.checked) {
        chars += numberChars

    }
    if (symbolCheckEl.checked) {
        chars += symbolChars
    }

    let password = ""

    for (let i = 0; i < passwordLength; i++) {
        const randomNumber = Math.floor(Math.random() * chars.length)
        password += chars.substring(randomNumber, randomNumber + 1)
    }
    inputEL.value = password

    calculateQuality()
    calculateFontSize()
}

function calculateQuality() {
    // 20% -> crítico => 100% algo safe
    // 64/64 = 1 => 100%

    const percent = Math.round(
        (passwordLength / 64) * 25 +
        (upperCaseCheckEl.checked ? 15 : 0) +
        (numberCheckEl.checked ? 25 : 0) +
        (symbolCheckEl.checked ? 35 : 0)
    )

    securityIndicatorBar.style.width = `${percent}%`

    if (percent > 69) {
        //safe
        securityIndicatorBar.classList.remove("critical")
        securityIndicatorBar.classList.remove("warning")
        securityIndicatorBar.classList.add("safe")
    } else if (percent > 50) {
        //warning
        securityIndicatorBar.classList.remove("critical")
        securityIndicatorBar.classList.add("warning")
        securityIndicatorBar.classList.remove("safe")
    } else {
        //critical
        securityIndicatorBar.classList.add("critical")
        securityIndicatorBar.classList.remove("warning")
        securityIndicatorBar.classList.remove("safe")
    }

    if (percent >= 100) {
        securityIndicatorBar.classList.add("completed")
    } else {
        securityIndicatorBar.classList.remove("completed")
    }
}

function calculateFontSize() {
    if (passwordLength > 45) {
        inputEL.classList.remove("font-sm")
        inputEL.classList.remove("font-xs")
        inputEL.classList.add("font-xxs")
    } else if (passwordLength > 32) {
        inputEL.classList.remove("font-sm")
        inputEL.classList.add("font-xs")
        inputEL.classList.remove("font-xxs")
    } else if (passwordLength > 22) {
        inputEL.classList.add("font-sm")
        inputEL.classList.remove("font-xs")
        inputEL.classList.remove("font-xxs")
    } else {
        inputEL.classList.remove("font-sm")
        inputEL.classList.remove("font-xs")
        inputEL.classList.remove("font-xxs")
    }
}
function copy() {
    navigator.clipboard.writeText(inputEL.value)
}

const passwordLengthEL = document.querySelector("#password-length")
passwordLengthEL.addEventListener("input", function () {
    passwordLength = passwordLengthEL.value
    document.querySelector("#password-length-text").innerText = passwordLength
    generatePassword()
})

upperCaseCheckEl.addEventListener("click", generatePassword)
numberCheckEl.addEventListener("click", generatePassword)
symbolCheckEl.addEventListener("click", generatePassword)
document.querySelector("#renew").addEventListener("click", generatePassword)

document.querySelector("#copy-1").addEventListener("click", copy)
document.querySelector("#copy-2").addEventListener("click", copy)