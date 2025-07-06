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
  targetDate: () => new Date( Date.now() + 30 * 24 * 60 * 60 * 1000 ),
} )

const timeLeft = ref<TimeLeft>( {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
} )

let intervalId: NodeJS.Timeout | null = null

function calculateTimeLeft(): TimeLeft {
  const target = new Date( props.targetDate )
  const now = new Date()
  const distance = target.getTime() - now.getTime()

  if( distance <= 0 ) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  const days = Math.floor( distance / ( 1000 * 60 * 60 * 24 ) )
  const hours = Math.floor( ( distance % ( 1000 * 60 * 60 * 24 ) ) / ( 1000 * 60 * 60 ) )
  const minutes = Math.floor( ( distance % ( 1000 * 60 * 60 ) ) / ( 1000 * 60 ) )
  const seconds = Math.floor( ( distance % ( 1000 * 60 ) ) / 1000 )

  return { days, hours, minutes, seconds }
}

onMounted( () => {
  timeLeft.value = calculateTimeLeft()

  intervalId = setInterval( () => {
    timeLeft.value = calculateTimeLeft()
  }, 1000 )
} )

onUnmounted( () => {
  if( intervalId ) {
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
      <div class="countdown-timer__label h20-rubik">
        {{ timeLeft.days === 1 ? 'Day' : 'Days' }}
      </div>
    </div>

    <div class="countdown-timer__block">
      <div class="countdown-timer__number">
        {{ timeLeft.hours }}
      </div>
      <div class="countdown-timer__label h20-rubik">
        {{ timeLeft.hours === 1 ? 'Hour' : 'Hours' }}
      </div>
    </div>

    <div class="countdown-timer__block">
      <div class="countdown-timer__number">
        {{ timeLeft.minutes }}
      </div>
      <div class="countdown-timer__label h20-rubik">
        {{ timeLeft.minutes === 1 ? 'Minute' : 'Minutes' }}
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.countdown-timer {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  position: relative;
  gap: 20px;

  @include phone_wide {
    gap: 0;
  }

  &__block {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 120px;

    @include phone_wide {
      min-width: 50px;
    }
  }

  &__number {
    @include h64();
    font-variant-numeric: tabular-nums;
    @include tablet {
      font-size: 42px;
      line-height: 46px;
    }
  }

  &__label {
    text-transform: capitalize;
    text-align: center;

    @include phone_wide {
      font-size: 13px;
    }
  }
}
</style>
