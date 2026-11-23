import { useEffect, useState } from "react";
import { Check, Copy, ExternalLink, Link2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface InviteLinkModalProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	inviteLink: string | null;
	employeeName?: string;
	employeeEmail?: string;
}

export function InviteLinkModal({
	open,
	onOpenChange,
	inviteLink,
	employeeName,
	employeeEmail,
}: InviteLinkModalProps) {
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		if (!open) {
			setCopied(false);
		}
	}, [open]);

	const handleCopy = async () => {
		if (!inviteLink) return;
		try {
			await navigator.clipboard.writeText(inviteLink);
			setCopied(true);
			toast.success("Invite link copied to clipboard");
			setTimeout(() => setCopied(false), 2000);
		} catch {
			toast.error("Failed to copy invite link");
		}
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-lg">
				<DialogHeader>
					<div className="flex items-center gap-2">
						<DialogTitle className="flex items-center gap-2">
							<Link2 className="h-5 w-5 text-primary" />
							Employee Invite Link
						</DialogTitle>
						<Badge variant="secondary" className="text-xs">
							Development
						</Badge>
					</div>
					<DialogDescription>
						Email sending is disabled in development mode. Copy the invite link
						below to test onboarding
						{employeeName ? (
							<>
								{" "}
								for <span className="font-medium text-foreground">{employeeName}</span>
								{employeeEmail ? ` (${employeeEmail})` : ""}
							</>
						) : employeeEmail ? (
							<>
								{" "}
								for <span className="font-medium text-foreground">{employeeEmail}</span>
							</>
						) : null}
						.
					</DialogDescription>
				</DialogHeader>

				<div className="space-y-2 py-2">
					<Label htmlFor="dev-invite-link">Invite URL</Label>
					<div className="flex items-center gap-2">
						<Input
							id="dev-invite-link"
							value={inviteLink ?? ""}
							readOnly
							onFocus={(e) => e.currentTarget.select()}
							className="font-mono text-xs"
						/>
						<Button
							type="button"
							variant="outline"
							size="icon"
							onClick={handleCopy}
							disabled={!inviteLink}
							title="Copy invite link"
						>
							{copied ? (
								<Check className="h-4 w-4 text-green-600" />
							) : (
								<Copy className="h-4 w-4" />
							)}
						</Button>
					</div>
				</div>

				<DialogFooter className="gap-2 sm:gap-2">
					{inviteLink && (
						<Button
							type="button"
							variant="outline"
							onClick={() => window.open(inviteLink, "_blank", "noopener,noreferrer")}
						>
							<ExternalLink className="mr-2 h-4 w-4" />
							Open Link
						</Button>
					)}
					<Button type="button" onClick={handleCopy} disabled={!inviteLink}>
						{copied ? (
							<>
								<Check className="mr-2 h-4 w-4" />
								Copied
							</>
						) : (
							<>
								<Copy className="mr-2 h-4 w-4" />
								Copy Link
							</>
						)}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
