import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

type UserStore = {
  username: string
  setUser: (username:string) => void
  getUser: () => void
  isAuthenticated: boolean;
  setAuthenticated: (auth: boolean) => void
}

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      username: "",
      setUser: (username) => set({ username }),
      getUser: () => {get().username},
      isAuthenticated: false,
      setAuthenticated: (auth) => set({ isAuthenticated: auth }),
    }),
    {
      name: 'user-storage', // name of the item in the storage (must be unique)
    //   storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    },
  ),
)
