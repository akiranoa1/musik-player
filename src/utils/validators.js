import {
  MAX_AUDIO_SIZE,
  MAX_COVER_SIZE,
  SUPPORTED_AUDIO_TYPES,
  SUPPORTED_IMAGE_TYPES
} from './constants'

export function validateEmail(
  email
) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    .test(email)
}

export function validatePassword(
  password
) {
  return password.length >= 6
}

export function validateAudio(
  file
) {

  if (!file) {
    return {
      valid: false,
      message: 'File lagu wajib dipilih'
    }
  }

  if (
    !SUPPORTED_AUDIO_TYPES.includes(
      file.type
    )
  ) {
    return {
      valid: false,
      message:
        'Format audio tidak didukung'
    }
  }

  if (
    file.size > MAX_AUDIO_SIZE
  ) {
    return {
      valid: false,
      message:
        'Ukuran audio terlalu besar'
    }
  }

  return {
    valid: true
  }
}

export function validateCover(
  file
) {

  if (!file) {
    return {
      valid: false,
      message:
        'Cover wajib dipilih'
    }
  }

  if (
    !SUPPORTED_IMAGE_TYPES.includes(
      file.type
    )
  ) {
    return {
      valid: false,
      message:
        'Format gambar tidak didukung'
    }
  }

  if (
    file.size > MAX_COVER_SIZE
  ) {
    return {
      valid: false,
      message:
        'Ukuran gambar terlalu besar'
    }
  }

  return {
    valid: true
  }
}