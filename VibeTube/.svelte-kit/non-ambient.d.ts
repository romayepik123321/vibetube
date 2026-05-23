
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	type MatcherParam<M> = M extends (param : string) => param is (infer U extends string) ? U : string;

	export interface AppTypes {
		RouteId(): "/" | "/api" | "/api/auth" | "/api/auth/login" | "/api/auth/logout" | "/api/auth/me" | "/api/auth/register" | "/api/comments" | "/api/comments/[id]" | "/api/comments/[id]/heart" | "/api/comments/[id]/like" | "/api/comments/[id]/pin" | "/api/liked" | "/api/liked/videos" | "/api/likes" | "/api/studio" | "/api/studio/comments" | "/api/studio/stats" | "/api/subscriptions" | "/api/users" | "/api/users/[id]" | "/api/user" | "/api/user/update" | "/api/videos" | "/api/videos/[id]" | "/api/videos/[id]/update" | "/api/watch-history" | "/channel" | "/channel/[id]" | "/history" | "/liked" | "/login" | "/my-videos" | "/register" | "/search" | "/settings" | "/studio" | "/studio/analytics" | "/studio/comments" | "/studio/edit" | "/studio/edit/[id]" | "/studio/videos" | "/trending" | "/upload" | "/watch-later" | "/watch" | "/watch/[id]";
		RouteParams(): {
			"/api/comments/[id]": { id: string };
			"/api/comments/[id]/heart": { id: string };
			"/api/comments/[id]/like": { id: string };
			"/api/comments/[id]/pin": { id: string };
			"/api/users/[id]": { id: string };
			"/api/videos/[id]": { id: string };
			"/api/videos/[id]/update": { id: string };
			"/channel/[id]": { id: string };
			"/studio/edit/[id]": { id: string };
			"/watch/[id]": { id: string }
		};
		LayoutParams(): {
			"/": { id?: string | undefined };
			"/api": { id?: string | undefined };
			"/api/auth": Record<string, never>;
			"/api/auth/login": Record<string, never>;
			"/api/auth/logout": Record<string, never>;
			"/api/auth/me": Record<string, never>;
			"/api/auth/register": Record<string, never>;
			"/api/comments": { id?: string | undefined };
			"/api/comments/[id]": { id: string };
			"/api/comments/[id]/heart": { id: string };
			"/api/comments/[id]/like": { id: string };
			"/api/comments/[id]/pin": { id: string };
			"/api/liked": Record<string, never>;
			"/api/liked/videos": Record<string, never>;
			"/api/likes": Record<string, never>;
			"/api/studio": Record<string, never>;
			"/api/studio/comments": Record<string, never>;
			"/api/studio/stats": Record<string, never>;
			"/api/subscriptions": Record<string, never>;
			"/api/users": { id?: string | undefined };
			"/api/users/[id]": { id: string };
			"/api/user": Record<string, never>;
			"/api/user/update": Record<string, never>;
			"/api/videos": { id?: string | undefined };
			"/api/videos/[id]": { id: string };
			"/api/videos/[id]/update": { id: string };
			"/api/watch-history": Record<string, never>;
			"/channel": { id?: string | undefined };
			"/channel/[id]": { id: string };
			"/history": Record<string, never>;
			"/liked": Record<string, never>;
			"/login": Record<string, never>;
			"/my-videos": Record<string, never>;
			"/register": Record<string, never>;
			"/search": Record<string, never>;
			"/settings": Record<string, never>;
			"/studio": { id?: string | undefined };
			"/studio/analytics": Record<string, never>;
			"/studio/comments": Record<string, never>;
			"/studio/edit": { id?: string | undefined };
			"/studio/edit/[id]": { id: string };
			"/studio/videos": Record<string, never>;
			"/trending": Record<string, never>;
			"/upload": Record<string, never>;
			"/watch-later": Record<string, never>;
			"/watch": { id?: string | undefined };
			"/watch/[id]": { id: string }
		};
		Pathname(): "/" | "/api/auth/login" | "/api/auth/logout" | "/api/auth/me" | "/api/auth/register" | "/api/comments" | `/api/comments/${string}` & {} | `/api/comments/${string}/heart` & {} | `/api/comments/${string}/like` & {} | `/api/comments/${string}/pin` & {} | "/api/liked/videos" | "/api/likes" | "/api/studio/comments" | "/api/studio/stats" | "/api/subscriptions" | `/api/users/${string}` & {} | "/api/user/update" | "/api/videos" | `/api/videos/${string}` & {} | `/api/videos/${string}/update` & {} | "/api/watch-history" | `/channel/${string}` & {} | "/history" | "/liked" | "/login" | "/my-videos" | "/register" | "/search" | "/settings" | "/studio" | "/studio/analytics" | "/studio/comments" | `/studio/edit/${string}` & {} | "/studio/videos" | "/trending" | "/upload" | "/watch-later" | `/watch/${string}` & {};
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/logo.png" | "/robots.txt" | "/uploads/.gitkeep" | string & {};
	}
}