<script setup lang="ts">
import { ref, computed, provide } from 'vue'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { ChevronLeft, ChevronRight, Check } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

export interface WizardStep {
  id: string
  title: string
  description?: string
  icon?: any
  isValid?: () => boolean | Promise<boolean>
  component?: any
}

const props = defineProps<{
  steps: WizardStep[]
  currentStep?: number
  showProgress?: boolean
  showStepNumbers?: boolean
  allowSkip?: boolean
  class?: string
}>()

const emit = defineEmits<{
  (e: 'step-change', step: number): void
  (e: 'complete', data: Record<string, any>): void
  (e: 'cancel'): void
}>()

const activeStep = ref(props.currentStep ?? 0)
const formData = ref<Record<string, any>>({})
const isNavigating = ref(false)

const progress = computed(() => ((activeStep.value + 1) / props.steps.length) * 100)

const canGoNext = computed(() => {
  if (activeStep.value >= props.steps.length - 1) return false
  const currentStepObj = props.steps[activeStep.value]
  if (currentStepObj.isValid) {
    return currentStepObj.isValid()
  }
  return true
})

const canGoPrevious = computed(() => activeStep.value > 0)

const currentStepData = computed(() => props.steps[activeStep.value])

const goToStep = async (stepIndex: number) => {
  if (stepIndex < 0 || stepIndex >= props.steps.length) return
  
  // Validate current step before leaving
  if (stepIndex > activeStep.value) {
    const currentStepObj = props.steps[activeStep.value]
    if (currentStepObj.isValid) {
      const isValid = await currentStepObj.isValid()
      if (!isValid) return
    }
  }

  isNavigating.value = true
  activeStep.value = stepIndex
  emit('step-change', stepIndex)
  
  // Small delay for smooth transition
  setTimeout(() => {
    isNavigating.value = false
  }, 100)
}

const nextStep = () => {
  if (canGoNext.value) {
    goToStep(activeStep.value + 1)
  }
}

const previousStep = () => {
  if (canGoPrevious.value) {
    goToStep(activeStep.value - 1)
  }
}

const complete = () => {
  emit('complete', formData.value)
}

const skip = () => {
  if (props.allowSkip && canGoNext.value) {
    nextStep()
  }
}

// Provide form data to child components
provide('wizardFormData', formData)
provide('wizardCurrentStep', activeStep)
provide('wizardSteps', props.steps)

defineExpose({
  nextStep,
  previousStep,
  goToStep,
  complete,
  formData,
  activeStep,
})
</script>

<template>
  <div :class="cn('w-full space-y-6', props.class)">
    <!-- Progress Bar -->
    <div v-if="showProgress" class="space-y-2">
      <div class="flex items-center justify-between text-sm text-muted-foreground">
        <span>Step {{ activeStep + 1 }} of {{ steps.length }}</span>
        <span>{{ Math.round(progress) }}%</span>
      </div>
      <div class="bg-primary/20 relative h-2 w-full overflow-hidden rounded-full">
        <div
          class="bg-primary h-full transition-all"
          :style="`width: ${progress}%`"
        />
      </div>
    </div>

    <!-- Step Indicators -->
    <div class="flex items-center justify-between">
      <div
        v-for="(step, index) in steps"
        :key="step.id"
        class="flex items-center flex-1"
      >
        <div class="flex items-center flex-1">
          <!-- Step Circle -->
          <div
            :class="cn(
              'flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors',
              index === activeStep
                ? 'border-primary bg-primary text-primary-foreground'
                : index < activeStep
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-muted bg-muted text-muted-foreground'
            )"
          >
            <Check v-if="index < activeStep" class="h-5 w-5" />
            <component
              v-else-if="step.icon"
              :is="step.icon"
              class="h-5 w-5"
            />
            <span v-else-if="showStepNumbers">{{ index + 1 }}</span>
          </div>

          <!-- Step Title -->
          <div class="ml-3 flex-1">
            <div
              :class="cn(
                'text-sm font-medium',
                index === activeStep ? 'text-foreground' : 'text-muted-foreground'
              )"
            >
              {{ step.title }}
            </div>
            <div
              v-if="step.description"
              :class="cn(
                'text-xs',
                index === activeStep ? 'text-muted-foreground' : 'text-muted-foreground/70'
              )"
            >
              {{ step.description }}
            </div>
          </div>
        </div>

        <!-- Connector Line -->
        <div
          v-if="index < steps.length - 1"
          :class="cn(
            'flex-1 h-0.5 mx-2',
            index < activeStep ? 'bg-primary' : 'bg-muted'
          )"
        />
      </div>
    </div>

    <!-- Step Content -->
    <div class="min-h-[300px]">
      <div v-if="isNavigating" class="flex items-center justify-center py-12">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
      <transition name="fade" mode="out-in">
        <div v-if="!isNavigating" :key="activeStep">
          <component
            v-if="currentStepData.component"
            :is="currentStepData.component"
            :step="currentStepData"
            :step-index="activeStep"
          />
          <slot
            v-else
            :name="`step-${activeStep}`"
            :step="currentStepData"
            :step-index="activeStep"
            :form-data="formData"
          />
        </div>
      </transition>
    </div>

    <!-- Navigation Buttons -->
    <div class="flex items-center justify-between pt-4 border-t">
      <div>
        <Button
          v-if="props.allowSkip && canGoNext"
          variant="ghost"
          @click="skip"
        >
          Skip
        </Button>
      </div>
      <div class="flex items-center gap-2">
        <Button
          v-if="canGoPrevious"
          variant="outline"
          @click="previousStep"
        >
          <ChevronLeft class="mr-2 h-4 w-4" />
          Previous
        </Button>
        <Button
          v-if="activeStep < steps.length - 1"
          :disabled="!canGoNext"
          @click="nextStep"
        >
          Next
          <ChevronRight class="ml-2 h-4 w-4" />
        </Button>
        <Button
          v-else
          :disabled="!canGoNext"
          @click="complete"
        >
          Complete
        </Button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

