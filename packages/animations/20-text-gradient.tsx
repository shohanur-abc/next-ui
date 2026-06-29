import { GradientText } from "@/components/animations/typography/gradient-text";

/** text-gradient-animate — a flowing gradient across headline text. */
export default function Example() {
    return (
        <GradientText as="h3" duration={2} className="text-center text-3xl">
            Gradient Headline
        </GradientText>
    )
}
