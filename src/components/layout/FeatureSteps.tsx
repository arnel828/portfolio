import { FeatureSteps } from "../ui/feature-section"

const features = [
  {
    step: 'Step 1',
    title: 'Discover & Plan',
    content: 'We begin by understanding your goals, requirements, and vision. Together, we outline the strategy, features, and design direction to ensure alignment from the start.',
    image: 'img/process/step1.avif'
  },
  {
    step: 'Step 2',
    title: 'Design & Build',
    content: 'I transform ideas into reality using clean, scalable code and modern frameworks. From design to development, everything is crafted to be functional, responsive, and user-friendly.',
    image: 'img/process/step2.avif'
  },
  {
    step: 'Step 3',
    title: 'Launch & Support',
    content: 'After thorough testing, your project goes live—fully optimized and ready to perform. I also provide ongoing support and maintenance to keep things running smoothly.',
    image: 'img/process/step3.avif'
  },
]

export function FeatureStepsF() {
  return (
      <FeatureSteps
        features={features}
        title="Simple & Smart Process"
        autoPlayInterval={4000}
        imageHeight="h-[500px]"
      />
  )
}