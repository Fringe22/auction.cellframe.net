<script setup lang="ts">
import {
	TooltipArrow,
	TooltipContent,
	TooltipPortal,
	TooltipProvider,
	TooltipRoot,
	TooltipTrigger
} from 'reka-ui'

// Интерфейс для пропсов компонента
interface WalletItemProps {
	walletName: string
	address: string
	balance: number
	currency?: string
}

// Пропсы компонента
const props = withDefaults( defineProps<WalletItemProps>(), {
	currency: 'CELL'
} )

// Реактивные переменные
const isCopying = ref( false )

// Вычисляемые свойства
const shortenedAddress = computed( () => {
	if ( !props.address ) { return '' }
	// Обрезаем адрес: первые 4 символа + ... + последние 4 символа
	if ( props.address.length <= 8 ) { return props.address }
	return `${ props.address.slice( 0, 4 ) }...${ props.address.slice( -4 ) }`
} )

const fullAddress = computed( () => props.address )

const formattedBalance = computed( () => {
	// Форматируем баланс с разделителями тысяч
	const formatted = new Intl.NumberFormat( 'ru-RU', {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	} ).format( props.balance )

	return `${ formatted } ${ props.currency }`
} )

// Функция копирования в буфер обмена
const copyToClipboard = async () => {
	if ( !props.address || isCopying.value ) { return }

	try {
		isCopying.value = true

		// Копируем адрес в буфер обмена
		await navigator.clipboard.writeText( props.address )

		// Можно добавить уведомление об успешном копировании
		console.log( 'Адрес скопирован в буфер обмена:', props.address )

		// Небольшая задержка для визуальной обратной связи
		await new Promise( resolve => setTimeout( resolve, 300 ) )
	} catch ( error ) {
		console.error( 'Ошибка при копировании в буфер обмена:', error )
	} finally {
		isCopying.value = false
	}
}
</script>

<template>
	<div class="wallet-item">
		<div class="wallet-name">
			{{ walletName }}
		</div>

		<TooltipProvider :delay-duration="300">
			<TooltipRoot>
				<TooltipTrigger as-child>
					<button
						class="wallet-address"
						:disabled="isCopying"
						@click="copyToClipboard"
					>
						{{ shortenedAddress }}
					</button>
				</TooltipTrigger>
				<TooltipPortal>
					<TooltipContent
						side="top"
						align="center"
						class="tooltip-content"
						style="z-index: 9999;"
					>
						{{ fullAddress }}
						<TooltipArrow />
					</TooltipContent>
				</TooltipPortal>
			</TooltipRoot>
		</TooltipProvider>

		<!-- Баланс кошелька -->
		<div class="wallet-balance">
			{{ formattedBalance }}
		</div>
	</div>
</template>

<style>
.wallet-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: #2a2a2a;
  border-radius: 12px;
}

.wallet-name {
  flex: 1;
}

.wallet-address {
  background: none;
  border: none;
  color: #888888;
  cursor: pointer;
  border-radius: 6px;
  transition: all 0.2s ease;
  margin: 0 12px;
}

.wallet-address:hover {
  background: rgba(255, 255, 255, 0.05);
  color: #aaaaaa;
}

.wallet-address:active {
  background: rgba(255, 255, 255, 0.1);
}

.wallet-address:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.wallet-balance {
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
  text-align: right;
  white-space: nowrap;
}

.tooltip-content {
  background: #1a1a1a;
  padding: 8px 12px;
  border-radius: 6px;
  box-shadow:
    0 4px 12px rgba(0, 0, 0, 0.4),
    0 0 0 1px rgba(255, 255, 255, 0.1);
  max-width: 300px;
  word-break: break-all;
  z-index: 50;
}

.tooltip-content[data-side="top"] {
  animation-name: slideUp;
}

.tooltip-content[data-side="bottom"] {
  animation-name: slideDown;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
