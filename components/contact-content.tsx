import { Container } from "@/components/container";
import { ExternalLinkCard } from "@/components/external-link-card";
import { CONTACT, SOCIALS } from "@/lib/site";

export function ContactContent() {
	return (
		<Container className="pb-16">
			<h1 className="page-heading animate">{CONTACT.title}</h1>
			<p className="mb-5 text-sm text-balance">{CONTACT.description}</p>
			<div className="mt-3 flex w-full flex-col gap-4">
				{SOCIALS.map((social) => (
					<ExternalLinkCard key={social.name} text={social.name} href={social.href} />
				))}
			</div>
		</Container>
	);
}
