// ==================== Configuration ====================
const API_BASE_URL = 'http://localhost:5000';
const MAX_CHARACTERS = 5000;

// ==================== DOM Elements ====================
const sourceLangSelect = document.getElementById('sourceLang');
const targetLangSelect = document.getElementById('targetLang');
const swapBtn = document.getElementById('swapBtn');
const inputText = document.getElementById('inputText');
const outputText = document.getElementById('outputText');
const charCount = document.getElementById('charCount');
const translateBtn = document.getElementById('translateBtn');
const clearBtn = document.getElementById('clearBtn');
const copyBtn = document.getElementById('copyBtn');
const speakBtn = document.getElementById('speakBtn');
const loadingOverlay = document.getElementById('loadingOverlay');
const messageContainer = document.getElementById('messageContainer');

// ==================== Event Listeners ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    console.log('✅ Translation Tool initialized');
});

function initializeEventListeners() {
    // Translate button
    translateBtn.addEventListener('click', handleTranslate);

    // Clear button
    clearBtn.addEventListener('click', handleClear);

    // Copy button
    copyBtn.addEventListener('click', handleCopy);

    // Speak button
    speakBtn.addEventListener('click', handleSpeak);

    // Swap languages button
    swapBtn.addEventListener('click', handleSwapLanguages);

    // Input text character count
    inputText.addEventListener('input', updateCharCount);

    // Enter key to translate
    inputText.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            handleTranslate();
        }
    });

    // Initial character count
    updateCharCount();
}

// ==================== Character Count ====================
function updateCharCount() {
    const currentLength = inputText.value.length;
    charCount.textContent = currentLength;

    const charCountElement = charCount.parentElement;
    charCountElement.classList.remove('warning', 'error');

    if (currentLength > MAX_CHARACTERS * 0.9) {
        charCountElement.classList.add('error');
    } else if (currentLength > MAX_CHARACTERS * 0.7) {
        charCountElement.classList.add('warning');
    }
}

// ==================== Translate Function ====================
async function handleTranslate() {
    // Validation
    const sourceLanguage = sourceLangSelect.value.trim();
    const targetLanguage = targetLangSelect.value.trim();
    const textToTranslate = inputText.value.trim();

    // Validate inputs
    if (!textToTranslate) {
        showMessage('Please enter text to translate', 'error');
        inputText.focus();
        return;
    }

    if (!sourceLanguage) {
        showMessage('Please select a source language', 'error');
        sourceLangSelect.focus();
        return;
    }

    if (!targetLanguage) {
        showMessage('Please select a target language', 'error');
        targetLangSelect.focus();
        return;
    }

    if (sourceLanguage === targetLanguage) {
        showMessage('Source and target languages cannot be the same', 'error');
        return;
    }

    if (textToTranslate.length > MAX_CHARACTERS) {
        showMessage(`Text exceeds maximum length of ${MAX_CHARACTERS} characters`, 'error');
        return;
    }

    // Disable button and show loading
    setTranslateButtonLoading(true);
    showLoadingOverlay(true);
    outputText.value = '';

    try {
        const response = await fetch(`${API_BASE_URL}/translate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: textToTranslate,
                sourceLang: sourceLanguage,
                targetLang: targetLanguage
            })
        });

        const data = await response.json();

        if (data.success) {
            outputText.value = data.translatedText;
            showMessage(`✅ Successfully translated from ${sourceLanguage} to ${targetLanguage}`, 'success');
            copyBtn.disabled = false;
            speakBtn.disabled = false;
        } else {
            showMessage(`Translation failed: ${data.error}`, 'error');
            copyBtn.disabled = true;
            speakBtn.disabled = true;
        }
    } catch (error) {
        console.error('Translation error:', error);
        showMessage(`Error: ${error.message || 'Failed to connect to translation service. Please ensure the backend is running.'}`, 'error');
        copyBtn.disabled = true;
        speakBtn.disabled = true;
    } finally {
        setTranslateButtonLoading(false);
        showLoadingOverlay(false);
    }
}

// ==================== Clear Function ====================
function handleClear() {
    inputText.value = '';
    outputText.value = '';
    sourceLangSelect.value = '';
    targetLangSelect.value = '';
    updateCharCount();
    copyBtn.disabled = true;
    speakBtn.disabled = true;
    inputText.focus();
    showMessage('All fields cleared', 'info');
}

// ==================== Copy Function ====================
async function handleCopy() {
    if (!outputText.value) {
        showMessage('Nothing to copy', 'error');
        return;
    }

    try {
        await navigator.clipboard.writeText(outputText.value);
        showMessage('✅ Translated text copied to clipboard', 'success');
        
        // Visual feedback
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '✓ Copied!';
        copyBtn.style.backgroundColor = '#10b981';
        
        setTimeout(() => {
            copyBtn.innerHTML = originalText;
            copyBtn.style.backgroundColor = '';
        }, 2000);
    } catch (error) {
        console.error('Copy error:', error);
        showMessage('Failed to copy text', 'error');
        
        // Fallback for older browsers
        fallbackCopy(outputText.value);
    }
}

// Fallback copy function for older browsers
function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showMessage('✅ Translated text copied to clipboard', 'success');
    } catch (error) {
        showMessage('Failed to copy text', 'error');
    }
    
    document.body.removeChild(textarea);
}

// ==================== Speak Function ====================
function handleSpeak() {
    if (!outputText.value) {
        showMessage('Nothing to read', 'error');
        return;
    }

    // Stop any ongoing speech
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        return;
    }

    const utterance = new SpeechSynthesisUtterance(outputText.value);
    
    // Set language based on target language
    const langCodes = {
        'English': 'en-US',
        'Hindi': 'hi-IN',
        'Telugu': 'te-IN',
        'Tamil': 'ta-IN',
        'Kannada': 'kn-IN',
        'Malayalam': 'ml-IN',
        'French': 'fr-FR',
        'German': 'de-DE',
        'Spanish': 'es-ES'
    };

    utterance.lang = langCodes[targetLangSelect.value] || 'en-US';
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    // Visual feedback while speaking
    utterance.onstart = () => {
        speakBtn.innerHTML = '⏸️ Stop';
        speakBtn.style.backgroundColor = '#ef4444';
        showMessage('🔊 Reading aloud...', 'info');
    };

    utterance.onend = () => {
        speakBtn.innerHTML = '🔊 Speak';
        speakBtn.style.backgroundColor = '';
        showMessage('✅ Reading completed', 'success');
    };

    utterance.onerror = (error) => {
        console.error('Speech error:', error);
        speakBtn.innerHTML = '🔊 Speak';
        speakBtn.style.backgroundColor = '';
        showMessage(`Speech error: ${error.error}`, 'error');
    };

    window.speechSynthesis.speak(utterance);
}

// ==================== Swap Languages Function ====================
function handleSwapLanguages() {
    const temp = sourceLangSelect.value;
    sourceLangSelect.value = targetLangSelect.value;
    targetLangSelect.value = temp;

    // If there's translated text, swap it back
    if (outputText.value && inputText.value) {
        const tempText = inputText.value;
        inputText.value = outputText.value;
        outputText.value = tempText;
        updateCharCount();
    }

    showMessage('✅ Languages swapped', 'info');
}

// ==================== UI Helper Functions ====================
function setTranslateButtonLoading(isLoading) {
    if (isLoading) {
        translateBtn.disabled = true;
        translateBtn.classList.add('loading');
    } else {
        translateBtn.disabled = false;
        translateBtn.classList.remove('loading');
    }
}

function showLoadingOverlay(show) {
    if (show) {
        loadingOverlay.classList.add('active');
    } else {
        loadingOverlay.classList.remove('active');
    }
}

// ==================== Message Display ====================
function showMessage(message, type = 'info') {
    const messageEl = document.createElement('div');
    messageEl.className = `message ${type}`;
    messageEl.textContent = message;

    messageContainer.appendChild(messageEl);

    // Auto-remove message after 4 seconds
    setTimeout(() => {
        messageEl.style.animation = 'slideInRight 0.4s ease-out reverse';
        setTimeout(() => {
            messageEl.remove();
        }, 400);
    }, 4000);
}

// ==================== Health Check ====================
async function checkBackendHealth() {
    try {
        const response = await fetch(`${API_BASE_URL}/health`);
        if (response.ok) {
            console.log('✅ Backend is running');
            return true;
        }
    } catch (error) {
        console.warn('⚠️ Backend health check failed');
        showMessage('⚠️ Backend server is not running. Please start the server with: npm start (in backend folder)', 'error');
        return false;
    }
}

// Check backend on page load
window.addEventListener('load', () => {
    setTimeout(checkBackendHealth, 500);
});

// ==================== Keyboard Shortcuts ====================
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Shift + C = Clear
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'C') {
        e.preventDefault();
        handleClear();
    }
});

console.log('✅ Script loaded and ready');
