# Graph Report - client  (2026-12-13)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 946 nodes · 2658 edges · 55 communities (36 shown, 19 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f71193b5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- UserSignupForm.tsx
- Button
- next
- lucide-react
- react
- authApi.ts
- GlobalActionDialog.tsx
- sidebar.tsx
- ScheduleLiveForm.tsx
- package.json
- NavBarProfilePopover.tsx
- EditAvatarTrigger.tsx
- cn
- utils.ts
- store.ts
- dependencies
- components.json
- ScheduledSlotCalender.tsx
- ShInput.tsx
- compilerOptions
- AdminHeaderTemplate
- field.tsx
- ProfileBasicDetails.tsx
- ADMIN_ROUTES
- Loading
- enums/index.ts
- CreateCategoryForm.tsx
- app/layout.tsx
- pagination.tsx
- AuctionPage.tsx
- settingsApi.ts
- routers/index.ts
- channels/index.ts
- react-hook-form
- eslint.config.mjs
- scripts
- avatar-update-schema.validator.ts
- SubmitButton.tsx
- postcss.config.mjs
- {
  useCreateCategoryMutation,
  useGetCategoriesQuery,
  useUpdateCategoryStatusMutation,
}
- {
  useGetUsersQuery,
  useUpdateUserStatusMutation,
  useGetUserByIdQuery,
}
- { useGetScheduledLviesQuery }
- {
  useConfirmRegistrationMutation,
  useResendOtpMutation,
  useAdminSigninMutation,
  useVerifyOtpResetPasswordMutation,
  useLogoutUserMutation,
  useSignupAdvertiserMutation,
  useSignupUserMutation,
  useGenerateOtpApiMutation,
  useUserSigninApiMutation,
  useResetPasswordMutation,
}
- {
  useGetChannelsQuery,
  useGetAllChannelsQuery,
  useGetChannelByIdQuery,
  useCreateChannelMutation,
  useGetChannelDetailsQuery,
  useGetChannelByIdAdminQuery,
  useUpdateChannelStatusMutation,
}
- {
  useGetDayLivesQuery,
  useGetMonthLivesQuery,
  useScheduleLiveMutation,
  useGetScheduledLivesQuery,
  useCancelScheduledLiveMutation,
}
- {
  useGetUserProfileQuery,
  useUpdateUserEmailMutation,
  useUpdateBasicProfileMutation,
  useVerifyOtpMutation,
  useUpdateSocialLinksMutation,
  useUpdateAvatarMutation,
}
- { useFetchBaseUserQuery }

## God Nodes (most connected - your core abstractions)
1. `cn()` - 158 edges
2. `react` - 85 edges
3. `next` - 60 edges
4. `Button()` - 49 edges
5. `lucide-react` - 47 edges
6. `sonner` - 26 edges
7. `ShInput()` - 22 edges
8. `Loading()` - 21 edges
9. `ROLE` - 20 edges
10. `radix-ui` - 20 edges

## Surprising Connections (you probably didn't know these)
- `SelectSeparator()` --calls--> `cn()`  [EXTRACTED]
  components/atoms/select.tsx → lib/utils.ts
- `DropdownMenuCheckboxItem()` --calls--> `cn()`  [EXTRACTED]
  components/atoms/dropdown-menu.tsx → lib/utils.ts
- `DropdownMenuLabel()` --calls--> `cn()`  [EXTRACTED]
  components/atoms/dropdown-menu.tsx → lib/utils.ts
- `DropdownMenuRadioItem()` --calls--> `cn()`  [EXTRACTED]
  components/atoms/dropdown-menu.tsx → lib/utils.ts
- `DropdownMenuShortcut()` --calls--> `cn()`  [EXTRACTED]
  components/atoms/dropdown-menu.tsx → lib/utils.ts

## Import Cycles
- None detected.

## Communities (55 total, 19 thin omitted)

### Community 0 - "UserSignupForm.tsx"
Cohesion: 0.05
Nodes (48): AdminSigninPage(), AdvertiserSignupPage(), VerifyEmailPage(), ResetPasswordPage(), LoginPage(), UserSingupOtpVerification(), UserSingup(), LinkText() (+40 more)

### Community 1 - "Button"
Cohesion: 0.07
Nodes (59): DropdownMenu(), DropdownMenuCheckboxItem(), DropdownMenuContent(), DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuRadioItem(), DropdownMenuSeparator(), DropdownMenuShortcut() (+51 more)

### Community 2 - "next"
Cohesion: 0.11
Nodes (30): layout(), layout(), layout(), layout(), AppSidebar(), Sidebar(), SidebarFooter(), SidebarHeader() (+22 more)

### Community 3 - "lucide-react"
Cohesion: 0.10
Nodes (33): UserDetails(), Badge(), BadgeProps, BooleanBadge(), BooleanBadgeProps, Field(), FieldProps, VerifiedBadge() (+25 more)

### Community 4 - "react"
Cohesion: 0.07
Nodes (23): page(), page(), page(), page(), Layout(), page(), page(), Layout() (+15 more)

### Community 5 - "authApi.ts"
Cohesion: 0.08
Nodes (24): ROLE, ADMIN, ADVERTISER, USER, AdvertiserSignup, AdvertiserSignupResponse, BaseUser, IConfirmRegistrationRequest (+16 more)

### Community 6 - "GlobalActionDialog.tsx"
Cohesion: 0.14
Nodes (24): page(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader() (+16 more)

### Community 7 - "sidebar.tsx"
Cohesion: 0.08
Nodes (28): Sheet(), SheetContent(), SheetDescription(), SheetFooter(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle() (+20 more)

### Community 8 - "ScheduleLiveForm.tsx"
Cohesion: 0.11
Nodes (14): page(), Category, CategorySelect(), CategorySelectProps, ScheduleLiveForm(), ScheduleLive(), channelBasicDetailsSchema, ScheduleLiveFormValues (+6 more)

### Community 9 - "package.json"
Cohesion: 0.11
Nodes (26): devDependencies, eslint-config-prettier@^10.1.8, prettier@^3.8.3, shadcn@^3.8.4, tailwindcss@^4, @tailwindcss/postcss@^4, tw-animate-css@^1.4.0, @types/jsonwebtoken@^9.0.10 (+18 more)

### Community 10 - "NavBarProfilePopover.tsx"
Cohesion: 0.14
Nodes (14): AuthLayout(), AuthLayout(), LinkButton(), Popover(), PopoverContent(), PopoverDescription(), PopoverHeader(), PopoverTitle() (+6 more)

### Community 11 - "EditAvatarTrigger.tsx"
Cohesion: 0.15
Nodes (16): Channels(), Dialog(), DialogContent(), DialogDescription(), DialogFooter(), DialogHeader(), DialogOverlay(), DialogPortal() (+8 more)

### Community 12 - "cn"
Cohesion: 0.14
Nodes (22): Avatar(), AvatarBadge(), AvatarFallback(), AvatarGroup(), AvatarGroupCount(), AvatarImage(), BreadcrumbEllipsis(), BreadcrumbItem() (+14 more)

### Community 13 - "utils.ts"
Cohesion: 0.14
Nodes (11): ButtonGroup(), ButtonGroupSeparator(), ButtonGroupText(), buttonGroupVariants, Separator(), SidebarSeparator(), Slider(), SearchBar() (+3 more)

### Community 14 - "store.ts"
Cohesion: 0.20
Nodes (12): axiosIntance, axiosBaseQuery(), categoryApi, adminApi, auctionApi, scheduledLiveApi, channelApi, liveApi (+4 more)

### Community 15 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, date-fns@^4.1.0, @hookform/resolvers@^5.2.2, jsonwebtoken@^9.0.3, lucide-react@^0.563.0, next@16.1.6 (+13 more)

### Community 16 - "components.json"
Cohesion: 0.10
Nodes (19): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+11 more)

### Community 17 - "ScheduledSlotCalender.tsx"
Cohesion: 0.17
Nodes (8): page(), CalendarSkeleton(), LiveItem, ProcessedLiveItem, ScheduleCalendar(), ViewChannel(), Calendar(), DetailedPageTemplate()

### Community 18 - "ShInput.tsx"
Cohesion: 0.19
Nodes (15): InputGroup(), InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants, InputGroupInput(), InputGroupText(), InputGroupTextarea() (+7 more)

### Community 19 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 20 - "AdminHeaderTemplate"
Cohesion: 0.21
Nodes (8): page(), Channel(), Users(), Category(), Channels(), UsersContent(), ScheduledLives(), AdminHeaderTemplate()

### Community 21 - "field.tsx"
Cohesion: 0.17
Nodes (14): HomePage(), Button(), buttonVariants, Field(), FieldContent(), FieldError(), FieldGroup(), FieldLegend() (+6 more)

### Community 22 - "ProfileBasicDetails.tsx"
Cohesion: 0.18
Nodes (9): ProfileBasicDetailsProps, ProfileBasicDetailsProps, OtpVerificationProps, UpdateEmailOtpVerification(), advertiserUpdateSchema, AdvertiserUpdateValues, baseUserUpdateSchema, sonner (+1 more)

### Community 23 - "ADMIN_ROUTES"
Cohesion: 0.18
Nodes (8): page(), Badge(), ChannelDetailsPage(), IChannelDetails, LiveStatusBadge(), STATUS_STYLES, ChannelProfile(), ADMIN_ROUTES

### Community 24 - "Loading"
Cohesion: 0.28
Nodes (10): page(), ProfilePage(), ProfileBasicDetailsAdvertiser(), Loading(), LoadingProps, ProfileBasicDetails(), ProfileHeader(), ProfileSocialLinks() (+2 more)

### Community 25 - "enums/index.ts"
Cohesion: 0.16
Nodes (9): UserContentType, SAFE_MODE, UNRESTRICTED, UserGender, FEMALE, MALE, NON_BINARY, PREFER_NOT_TO_SAY (+1 more)

### Community 26 - "CreateCategoryForm.tsx"
Cohesion: 0.23
Nodes (7): CreateCategoryFormPage(), InputGroup, InputGroupProps, CreateCategoryForm(), CategoryFormValues, categorySchema, @hookform/resolvers

### Community 27 - "app/layout.tsx"
Cohesion: 0.17
Nodes (7): geistMono, geistSans, metadata, ReduxProvider(), store, next-themes@^0.4.6, next-themes

### Community 28 - "pagination.tsx"
Cohesion: 0.36
Nodes (10): Pagination(), PaginationContent(), PaginationEllipsis(), PaginationItem(), PaginationLink(), PaginationLinkProps, PaginationNext(), PaginationPrevious() (+2 more)

### Community 29 - "AuctionPage.tsx"
Cohesion: 0.29
Nodes (7): page(), AuctoinBidListTable(), DonutChart(), IGetAuctionAnalyticsOutput, ScheduledLiveCard(), AuctionPage(), { useGetAuctionOverviewQuery }

### Community 30 - "settingsApi.ts"
Cohesion: 0.27
Nodes (5): ProfileSocialLinksProps, SocialLinkData, SocialLinksFormValues, strictSocialLinksSchema, UpdateBasicUserInterface

### Community 31 - "routers/index.ts"
Cohesion: 0.29
Nodes (3): page(), ScheduledLives(), ADVERTISER_ROUTES

### Community 33 - "react-hook-form"
Cohesion: 0.29
Nodes (3): Props, Props, react-hook-form

### Community 34 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.1.6, eslint, eslint-config-next

### Community 35 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 36 - "avatar-update-schema.validator.ts"
Cohesion: 0.50
Nodes (3): ACCEPTED_IMAGE_TYPES, AvatarUpdateInput, avatarUpdateSchema

## Knowledge Gaps
- **25 isolated node(s):** `SAFE_MODE`, `UNRESTRICTED`, `FEMALE`, `MALE`, `NON_BINARY` (+20 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 218 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `UserSignupForm.tsx`, `Button`, `next`, `GlobalActionDialog.tsx`, `sidebar.tsx`, `ScheduleLiveForm.tsx`, `package.json`, `NavBarProfilePopover.tsx`, `EditAvatarTrigger.tsx`, `cn`, `utils.ts`, `dependencies`, `ScheduledSlotCalender.tsx`, `ShInput.tsx`, `AdminHeaderTemplate`, `field.tsx`, `ProfileBasicDetails.tsx`, `ADMIN_ROUTES`, `CreateCategoryForm.tsx`, `pagination.tsx`, `AuctionPage.tsx`, `settingsApi.ts`?**
  _High betweenness centrality (0.197) - this node is a cross-community bridge._
- **What connects `SAFE_MODE`, `UNRESTRICTED`, `FEMALE` to the rest of the system?**
  _25 weakly-connected nodes found - possible missing edges._
- **Should `UserSignupForm.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0506578947368421 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `UserSignupForm.tsx`, `Button`, `lucide-react`, `react`, `authApi.ts`, `GlobalActionDialog.tsx`, `ScheduleLiveForm.tsx`, `package.json`, `NavBarProfilePopover.tsx`, `EditAvatarTrigger.tsx`, `utils.ts`, `dependencies`, `ScheduledSlotCalender.tsx`, `AdminHeaderTemplate`, `ProfileBasicDetails.tsx`, `ADMIN_ROUTES`, `CreateCategoryForm.tsx`, `app/layout.tsx`, `pagination.tsx`, `AuctionPage.tsx`, `routers/index.ts`, `channels/index.ts`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.07056798623063683 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `UserSignupForm.tsx`, `Button`, `next`, `GlobalActionDialog.tsx`, `sidebar.tsx`, `NavBarProfilePopover.tsx`, `EditAvatarTrigger.tsx`, `utils.ts`, `ShInput.tsx`, `field.tsx`, `pagination.tsx`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `next` be split into smaller, more focused modules?**
  _Cohesion score 0.11312217194570136 - nodes in this community are weakly interconnected._