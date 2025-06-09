<script setup lang="ts">
interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

interface Props {
  targetDate: string | Date
}

const props = withDefaults( defineProps<Props>(), {
  targetDate: () => new Date( Date.now() + 30 * 24 * 60 * 60 * 1000 )
} )

const timeLeft = ref<TimeLeft>( {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0
} )

const isExpired = ref( false )

let intervalId: NodeJS.Timeout | null = null

function calculateTimeLeft(): TimeLeft {
  const target = new Date( props.targetDate )
  const now = new Date()
  const distance = target.getTime() - now.getTime()

  if ( distance <= 0 ) {
    isExpired.value = true
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  const days = Math.floor( distance / ( 1000 * 60 * 60 * 24 ) )
  const hours = Math.floor( ( distance % ( 1000 * 60 * 60 * 24 ) ) / ( 1000 * 60 * 60 ) )
  const minutes = Math.floor( ( distance % ( 1000 * 60 * 60 ) ) / ( 1000 * 60 ) )
  const seconds = Math.floor( ( distance % ( 1000 * 60 ) ) / 1000 )

  isExpired.value = false
  return { days, hours, minutes, seconds }
}

onMounted( () => {
  timeLeft.value = calculateTimeLeft()

  intervalId = setInterval( () => {
    timeLeft.value = calculateTimeLeft()
    if ( isExpired.value && intervalId ) {
      clearInterval( intervalId )
      intervalId = null
    }
  }, 1000 )
} )

onUnmounted( () => {
  if ( intervalId ) {
    clearInterval( intervalId )
    intervalId = null
  }
} )
</script>

<template>
  <div class="countdown-timer">
    <div class="countdown-timer__block">
      <div class="countdown-timer__number">
        {{ timeLeft.days }}
      </div>
      <div class="countdown-timer__label h16-regular">
        {{ timeLeft.days === 1 ? 'Day' : 'Days' }}
      </div>
    </div>

    <div class="countdown-timer__block">
      <div class="countdown-timer__number">
        {{ timeLeft.hours }}
      </div>
      <div class="countdown-timer__label h16-regular">
        {{ timeLeft.hours === 1 ? 'Hour' : 'Hours' }}
      </div>
    </div>

    <div class="countdown-timer__block">
      <div class="countdown-timer__number">
        {{ timeLeft.minutes }}
      </div>
      <div class="countdown-timer__label h16-regular">
        {{ timeLeft.minutes === 1 ? 'Minute' : 'Minutes' }}
      </div>
    </div>

    <div v-if="isExpired" class="countdown-timer__expired">
      <div class="countdown-timer__expired-text h20-bold">
        TIME IS OVER
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.countdown-timer {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  position: relative;

  @media (max-width: 768px) {
    gap: 20px;
  }

  @media (max-width: 480px) {
    gap: 16px;
  }

  &__block {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 120px;

    @media (max-width: 768px) {
      min-width: 100px;
      padding: 24px 16px;
      gap: 12px;
    }

    @media (max-width: 480px) {
      min-width: 80px;
      padding: 16px 12px;
      gap: 8px;
    }
  }

  &__number {
		@include h60();
    font-variant-numeric: tabular-nums;

    @media (max-width: 768px) {
    }

    @media (max-width: 480px) {
    }
  }

  &__label {
    color: rgba(255, 255, 255, 0.7);
    text-transform: capitalize;
    font-weight: 400;
    letter-spacing: 0.5px;
    text-align: center;

    @media (max-width: 480px) {
      font-size: 0.875rem;
    }
  }

  &__expired {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(220, 38, 38, 0.9);
    backdrop-filter: blur(10px);
    border: 2px solid rgba(220, 38, 38, 0.8);
    border-radius: 20px;
    padding: 20px 32px;
    z-index: 10;
  }

  &__expired-text {
    color: #ffffff;
    text-align: center;
    white-space: nowrap;
  }
}
</style>
