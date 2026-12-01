'use client'

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export const languageOptions = [
  { code: 'en', label: 'English', shortLabel: 'EN', flag: 'gb', locale: 'en-GB' },
  { code: 'hi', label: 'Hindi', shortLabel: 'HI', flag: 'in', locale: 'hi-IN' },
  { code: 'ta', label: 'Tamil', shortLabel: 'TA', flag: 'in', locale: 'ta-IN' },
  { code: 'bn', label: 'Bengali', shortLabel: 'BN', flag: 'bd', locale: 'bn-BD' },
  { code: 'ar', label: 'Arabic', shortLabel: 'AR', flag: 'ae', locale: 'ar-AE' },
  { code: 'fr', label: 'Français', shortLabel: 'FR', flag: 'fr', locale: 'fr-FR' },
  { code: 'de', label: 'Deutsch', shortLabel: 'DE', flag: 'de', locale: 'de-DE' },
  { code: 'es', label: 'Español', shortLabel: 'ES', flag: 'es', locale: 'es-ES' },
  { code: 'pt-BR', label: 'Português', shortLabel: 'PT', flag: 'br', locale: 'pt-BR' },
  { code: 'ja', label: 'Japanese', shortLabel: 'JA', flag: 'jp', locale: 'ja-JP' },
  { code: 'zh-CN', label: 'Chinese (Simplified)', shortLabel: 'ZH', flag: 'cn', locale: 'zh-CN' },
  { code: 'ru', label: 'Russian', shortLabel: 'RU', flag: 'ru', locale: 'ru-RU' },
  { code: 'it', label: 'Italiano', shortLabel: 'IT', flag: 'it', locale: 'it-IT' },
  { code: 'ko', label: 'Korean', shortLabel: 'KO', flag: 'kr', locale: 'ko-KR' },
  { code: 'id', label: 'Bahasa Indonesia', shortLabel: 'ID', flag: 'id', locale: 'id-ID' },
] as const

export const currencyOptions = [
  { code: 'INR', label: 'INR · India', shortLabel: 'INR', flag: 'in', locale: 'en-IN', rate: 1 },
  { code: 'USD', label: 'USD · United States', shortLabel: 'USD', flag: 'us', locale: 'en-US', rate: 0.012 },
  { code: 'GBP', label: 'GBP · United Kingdom', shortLabel: 'GBP', flag: 'gb', locale: 'en-GB', rate: 0.0094 },
  { code: 'EUR', label: 'EUR · Europe', shortLabel: 'EUR', flag: 'eu', locale: 'de-DE', rate: 0.011 },
  { code: 'AED', label: 'AED · UAE', shortLabel: 'AED', flag: 'ae', locale: 'en-AE', rate: 0.044 },
  { code: 'CAD', label: 'CAD · Canada', shortLabel: 'CAD', flag: 'ca', locale: 'en-CA', rate: 0.0165 },
  { code: 'AUD', label: 'AUD · Australia', shortLabel: 'AUD', flag: 'au', locale: 'en-AU', rate: 0.0183 },
  { code: 'SGD', label: 'SGD · Singapore', shortLabel: 'SGD', flag: 'sg', locale: 'en-SG', rate: 0.016 },
  { code: 'JPY', label: 'JPY · Japan', shortLabel: 'JPY', flag: 'jp', locale: 'ja-JP', rate: 1.8 },
  { code: 'BDT', label: 'BDT · Bangladesh', shortLabel: 'BDT', flag: 'bd', locale: 'bn-BD', rate: 1.43 },
] as const

type LanguageCode = (typeof languageOptions)[number]['code']
type CurrencyCode = (typeof currencyOptions)[number]['code']

type SitePreferences = {
  language: LanguageCode
  setLanguage: (language: LanguageCode) => void
  currency: CurrencyCode
  setCurrency: (currency: CurrencyCode) => void
  formatPrice: (amountInr: number) => string
}

const SitePreferencesContext = createContext<SitePreferences | null>(null)

export function SitePreferencesProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<LanguageCode>('en')
  const [currency, setCurrency] = useState<CurrencyCode>('INR')

  useEffect(() => {
    document.documentElement.lang = languageOptions.find((option) => option.code === language)?.locale ?? 'en'
  }, [language])

  const value = useMemo<SitePreferences>(() => ({
    language,
    setLanguage,
    currency,
    setCurrency,
    formatPrice(amountInr) {
      const selectedCurrency = currencyOptions.find((option) => option.code === currency) ?? currencyOptions[0]
      const amount = amountInr * selectedCurrency.rate
      const fractionDigits = currency === 'INR' || currency === 'JPY' ? 0 : 2
      return new Intl.NumberFormat(selectedCurrency.locale, {
        style: 'currency',
        currency: selectedCurrency.code,
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
      }).format(amount)
    },
  }), [language, currency])

  return <SitePreferencesContext.Provider value={value}>{children}</SitePreferencesContext.Provider>
}

export function useSitePreferences() {
  const preferences = useContext(SitePreferencesContext)
  if (!preferences) throw new Error('useSitePreferences must be used inside SitePreferencesProvider')
  return preferences
}

export function LocalizedPrice({ amountInr }: { amountInr: number }) {
  const { formatPrice } = useSitePreferences()
  return <>{formatPrice(amountInr)}</>
}

export function RegionalPriceNote() {
  const { currency } = useSitePreferences()
  if (currency === 'INR') return null
  return <p className="regional-price-note">Prices shown in {currency} are indicative conversions from INR. Confirm the final amount at checkout.</p>
}
