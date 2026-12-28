"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
	XMarkIcon,
	SparklesIcon,
} from "@heroicons/react/24/outline";
import GoogleSignButton from "./GoogleSignButton";

interface AuthModalProps {
	isOpen: boolean;
	onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
	const handleClose = () => {
		onClose();
	};

	return (
		<AnimatePresence>
			{isOpen && (
				<>
					{/* Backdrop */}
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						onClick={handleClose}
						className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
					/>

					{/* Modal */}
					<div className="fixed inset-0 flex items-center justify-center z-50 p-4">
						<motion.div
							initial={{ opacity: 0, scale: 0.9, y: 20 }}
							animate={{ opacity: 1, scale: 1, y: 0 }}
							exit={{ opacity: 0, scale: 0.9, y: 20 }}
							className="relative bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-gray-800/95 backdrop-blur-2xl border border-gray-700/50 rounded-3xl p-8 w-full max-w-md shadow-2xl shadow-indigo-500/10">
							{/* Animated Background Orbs */}
							<div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -z-10" />
							<div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -z-10" />

							{/* Close Button */}
							<button
								onClick={handleClose}
								className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors z-10">
								<XMarkIcon className="w-6 h-6" />
							</button>

							{/* Content */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								className="relative">
								{/* Header */}
								<div className="text-center mb-8">
									<motion.div
										initial={{ scale: 0 }}
										animate={{ scale: 1 }}
										transition={{ delay: 0.1, type: "spring" }}
										className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4">
										<img src="/images/logo.png" alt="Logo" className="w-16 h-16 animate-pulse hover:rotate-45 transition-all duration-500" />
									</motion.div>
									<h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">
										Welcome! 👋
									</h2>
									<p className="text-gray-400 text-sm">
										Sign in with your Google account to get started
									</p>
								</div>

								{/* Google Sign In Button */}
								<div className="space-y-4">
									<GoogleSignButton />

									{/* Footer Info */}
									<div className="text-center">
										<p className="text-xs text-gray-500">
											By signing in, you agree to our Terms of Service
										</p>
									</div>
								</div>
							</motion.div>
						</motion.div>
					</div>
				</>
			)}
		</AnimatePresence>
	);
}
