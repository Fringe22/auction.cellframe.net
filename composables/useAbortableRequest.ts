interface AbortableRequestState {
  isLoading: Ref<boolean>
  error: Ref<string | null>
  abortController: Ref<AbortController | null>
}

export const useAbortableRequest = (): AbortableRequestState & {
  executeRequest: <T>(
    requestFn: ( controller: AbortController ) => Promise<T>,
    options?: { timeout?: number }
  ) => Promise<T | null>
  abortRequest: ( reason?: string ) => void
  reset: () => void
} => {
  const isLoading = ref( false )
  const error = ref<string | null>( null )
  const abortController = ref<AbortController | null>( null )
  const executeRequest = async <T>(
    requestFn: ( controller: AbortController ) => Promise<T>,
    options: { timeout?: number } = {},
  ): Promise<T | null> => {
    const { timeout = 60000 } = options
    reset()
    abortController.value = new AbortController()
    isLoading.value = true
    const timeoutId = setTimeout( () => {
      abortRequest( 'Error: Request timed out' )
    }, timeout )

    try {
      const result = await requestFn( abortController.value )

      clearTimeout( timeoutId )

      return result
    } catch ( err: any ) {
      clearTimeout( timeoutId )

      if ( err.name === 'AbortError' ) {
        error.value = 'Error: Request was aborted'
      } else if ( err.code === 'ECONNABORTED' ) {
        error.value = 'Error: Request timed out'
      } else if ( err.message ) {
        error.value = err.message
      } else {
        error.value = 'Error: Unknown error'
      }

      console.error( 'Error in request:', err )
      return null
    } finally {
      isLoading.value = false
    }
  }
  const abortRequest = ( reason = 'Error: Request was aborted by user' ) => {
    if ( abortController.value ) {
      abortController.value.abort( reason )
      error.value = reason
    }
  }
  const reset = () => {
    error.value = null
    isLoading.value = false
  }

  return {
    isLoading,
    error,
    abortController,
    executeRequest,
    abortRequest,
    reset,
  }
}
