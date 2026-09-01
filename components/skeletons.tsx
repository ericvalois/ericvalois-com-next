import { SkeletonExit } from "@/components/content-reveal";

function Bone({ className }: { className: string }) {
	return <div className={`animate-pulse rounded bg-surface-3 ${className}`} />;
}

export function HomeSkeleton() {
	return (
		<SkeletonExit>
			<div className="mx-auto max-w-screen-md space-y-24 p-5 pb-16">
				<section>
					<Bone className="mb-5 h-8 w-56" />
					<Bone className="mb-3 h-24 w-full" />
					<Bone className="mb-8 h-20 w-5/6" />
					<Bone className="mb-4 h-6 w-32" />
					<div className="flex flex-wrap gap-1">
						{Array.from({ length: 8 }).map((_, index) => (
							<Bone key={index} className="h-6 w-24" />
						))}
					</div>
				</section>
				<section className="space-y-4">
					<Bone className="h-6 w-40" />
					<Bone className="h-28 w-full" />
					<Bone className="h-28 w-full" />
					<Bone className="h-28 w-full" />
				</section>
			</div>
		</SkeletonExit>
	);
}

export function ProjectsSkeleton() {
	return (
		<SkeletonExit>
			<div className="mx-auto max-w-screen-md space-y-6 px-5 py-5">
				<Bone className="h-8 w-40" />
				<div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
					<div className="space-y-2">
						<Bone className="h-8 w-full" />
						<Bone className="h-8 w-full" />
						<Bone className="h-8 w-full" />
					</div>
					<div className="space-y-3 sm:col-span-2">
						<Bone className="h-28 w-full" />
						<Bone className="h-28 w-full" />
						<Bone className="h-28 w-full" />
					</div>
				</div>
			</div>
		</SkeletonExit>
	);
}

export function ContactSkeleton() {
	return (
		<SkeletonExit>
			<div className="mx-auto max-w-screen-md space-y-4 px-5 py-5">
				<Bone className="h-8 w-48" />
				<Bone className="h-5 w-72" />
				<Bone className="h-16 w-full" />
				<Bone className="h-16 w-full" />
				<Bone className="h-16 w-full" />
			</div>
		</SkeletonExit>
	);
}

export function ArticleSkeleton() {
	return (
		<SkeletonExit>
			<div className="mx-auto max-w-screen-md space-y-6 px-5 py-5">
				<Bone className="h-8 w-32" />
				<Bone className="h-5 w-48" />
				<Bone className="h-10 w-3/4" />
				<Bone className="h-64 w-full" />
				<Bone className="h-24 w-full" />
				<Bone className="h-24 w-5/6" />
			</div>
		</SkeletonExit>
	);
}

export function NotFoundSkeleton() {
	return (
		<SkeletonExit>
			<div className="mx-auto max-w-screen-md p-5">
				<Bone className="h-8 w-56" />
			</div>
		</SkeletonExit>
	);
}
