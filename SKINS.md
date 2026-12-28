# Outfit designer · 服飾配搭室

Double-click **Skin-Designer.html**. Start with any set or select individual hats, tops, bottoms, shoes and bags. Tap a selected item again to remove it. Try a walk, wave or cheer in the mirror. In 3D use the arrows for side and back views. The pixel preview faces forward. The designer works offline without opening a player profile.

Write down the five characters next to **Look code**. In the game, press **V → Look code**, enter the code, then choose **Try on**. Select **Wear outfit** or review the cost of missing items. **Saved looks** keeps three combinations per game profile. You can preview every item in the separate designer. Buying, earning and saving outfits take place only in the game.

雙擊 **Skin-Designer.html**，按「繁中」。先選套裝或逐件配搭帽子、上衣、下裝、鞋子和背包。再點一次即可脫下。在遊戲按 **V**，選「造型碼」，輸入五個字元後按「試穿」。免費配搭可直接穿上。部分服飾需要貝幣或樂園明信片。配搭室不會讀取或寫入遊戲進度。

## Nine collections · 九個系列

**54 new skins** opens **Sky legends** with the dragon already in the mirror. Select an outfit to try it, or select it again to take it off. Choose another collection with the arrows or list. Change the **Scene** to keep your outfit and try a different background. The mirror remembers the scene while it is open. It stays in the fitting room when you leave.

Everyday, Rare, Epic, Legendary and Crossover describe the designs. All the pieces below are free, with no random draw. The six crossover pairings are Dot and Sky patrol, Pip and Fig’s bakery, Kai and Blossom Grove, Nova and Moon keeper, the carousel and Pearl parade, and the post office and the kite festival.

選擇「54 款新造型」，再用箭頭或清單選擇系列。點一下試穿，再點一下脫下。換「場景」可以穿着同一套服飾欣賞不同的背景。背景只會在試衣時顯示。日常、稀有、史詩、傳說、聯乘都是服飾款式，全部免費。每個系列有六套。將下表的字元重複五次，就能試穿整套。英文大小寫有別。

Read each row from left to right. Repeat one character five times for a full set. **AAAAA** is Jade dragon. **aaaaa** is Mooncake. **Aa78z** mixes a dragon hat, a mooncake blouse, a pony skirt, air mail trainers and star cat wings.

| Collection | Characters | Outfits in order |
| --- | --- | --- |
| Sky legends · 雲上傳說 | `ABCDEF` | Jade dragon, Sun phoenix, Solar eclipse, Ice empress, Storm chaser, Koi prince |
| Neon arcade · 霓虹遊樂場 | `GHIJKL` | Titan zero, Disco kitty, Turbo dash, Little alien, Pixel pop, Ring runner |
| Coral reef · 珊瑚礁 | `MNOPQR` | Reef shark, Jelly queen, Sea turtle, Inky octopus, Red claw, Pearl diver |
| Hidden garden · 秘密花園 | `STUVWX` | Toadstool, Honey bee, Pea shoot, Moon moth, Acorn scout, Pink lotus |
| Lantern night · 花燈之夜 | `YZabcd` | Lion dance, Lucky lantern, Mooncake, Sky spark, Fan dancer, Drum captain |
| Tea time · 茶餐廳 | `efghij` | Pineapple bun, Milk tea, Butter toast, Watermelon, Berry sundae, Head chef |
| Snow peak · 雪山之巔 | `klmnop` | Arctic fox, Penguin, Reindeer, Slope star, Snow beast, Snow buddy |
| Everyday · 日常街景 | `qrstuv` | Home team, Pier fishing, Art class, Paper round, Sunday walk, Garden club |
| Crossovers · 聯乘特集 | `wxyz78` | Captain Dot, Bunny baker, Panda bloom, Star cat, Dream pony, Air mail |

The artist’s source is `lookbook.js`. Each row defines a permanent ID and model key, both names, a visual tier, seven colours, the cuts for four slots and an optional pairing. Keep IDs case-sensitive. Headpieces use `look-hats.js` for 3D and `look-pixels.js` for the sprite and portrait. The other pieces use `tailoring.js` for 3D, `flat.js` for pixel art and `look-icons.js` for item pins. `look-scenes.js` supplies the illustrated backgrounds. These sets use the existing five-slot closet and have their own IDs independent of the Pattern studio's numbered animal suits. Use the current build to reopen a profile with letter codes. Pre-expansion builds only understand codes made from 0–6.

## Look codes

Each position identifies one item in the order **hat, top, legs, shoes, bag**. Zero leaves that part of the original outfit visible. Keep leading zeros. For example, **22222** is Puddle duck, **12121** pairs a sailor cap, shorts and life ring with a raincoat and boots, and **00000** restores the underlying outfit.

| Digit | Collection | How to wear it |
| --- | --- | --- |
| 1 | Harbour club | Free |
| 2 | Puddle duck | Free |
| 3 | Sky patrol | 25 Shells for all five pieces |
| 4 | Cherry picnic | 23 Shells for all five pieces |
| 5 | Moon keeper | 29 Shells for all five pieces |
| 6 | Pearl parade | Free coat and bloomers. The wheel, carousel and boat postcards unlock the crown, boots and purse respectively. |

The original six sets are under **Bay favourites**. The game charges only for priced pieces you still need. The collection order and slot order in `clothes.js` are part of the save format. Each purchased ID joins the zero-based slot index and its collection digit. Keep both stable. `life.closet` is optional in v4. It contains the worn code, purchased IDs and three saved codes. Free pieces and postcard rewards are derived from the catalogue and the player's existing cards. `closet.js` drives the shared fitting room. `tailoring.js` supplies the garment shapes. Preview codes never grant ownership.

## Optional Pattern studio · 圖案設計室

Scroll below the item wardrobe to make a classic animal suit for the workshop. **Save skin** and **Open skin** apply to this separate pattern draft. Unsaved drafts last until you reload or close the page. Keep the five-character code separately for any outfit you want to try in the game.

在配搭室下方的「圖案設計室」可以另行製作動物套裝。關閉前按「儲存造型」，下次按「開啟造型」即可繼續編輯副本。

1. Start with the Pear blossom example or select a copy of a shop outfit. Choose a cut, hat, ear shape, trousers, coat, trim and shoe colour. Give the outfit two names and a positive whole price in imaginary Shells.
2. Tap a palette colour, then tap or drag over the patch. The grid also accepts arrow keys and Enter. **Base** restores a cell to the underlying coat colour. **Mirror** paints the opposite column too. **Undo** can recover the previous drawing after a clear or sample change.
3. Turn the character and check the front and back. Try Walk, Wave or Spin and return to Still. WebGL 2 enables the actual animated model. Without WebGL 2 a front-facing pixel sketch shows the silhouette and patch.
4. Press **Save skin** to download the outfit, initially `005-skin.json`. For a draft you can keep that file anywhere. **Open skin** reads a copy into the current draft. Use **Undo** to get back to your previous drawing. The designer always assigns a new outfit the next available ID.
5. To add it to the game, put one finished JSON file in [outfits/](outfits/) beside the other source files and run `python3 build.py` in the source folder. Both standalone files now include the design. Reopen **Skin-Designer.html** after each addition so the next ID advances. Keep all released files and their IDs, as saved wardrobes refer to those numbers.
6. In a test profile, open **Home → Skins**. Check both languages and views, the purchase receipt, wardrobe, reload and a custom jacket with the new hood. Select **Full suit** in **Clothes → Work & Studio** to see the matching top again.

要加入遊戲，請將完成的 JSON 檔放進 `outfits/`，在原始碼資料夾執行 `python3 build.py`。每加入一個造型後，先重新開啟新版工房，下一個造型就會有新編號。請保留玩家已購買的造型檔和原編號。在全新的測試玩家檔案中開啟「小屋 → 造型」試穿。

The default build writes the playable inside this source folder. If your usual playable is the copy one folder above, run `python3 build.py ../Kitepost-Bay-Next.html` after checking the source build. Use the same browser and file location to keep access to existing progress.

The original **Select code** workflow still works. Copy the entry with its leading comma into `skins.js` before the final `]` of `skinCatalog` and rebuild. Use only one installation method per outfit. The builder reads each entry as data and uses the internal ID to match existing wardrobes. Filenames have no effect on ownership.

## How the model fits together

| Source | What changes here |
| --- | --- |
| `skins.js` | Each ID selects one set of clothing parameters. The 12 entries in `studioPalette` supply zero-based indices for `base`, `hat`, `pants` and `ink`. The cut `f` is 0 for a jacket, 1 for a long coat and 2 for an apron. `sole` and `trim` are six-digit hex colours. |
| `skinPixels` | Eight rows of eight marks run from top left to bottom right. A dot follows the base colour. Other letters select entries in the skin’s `ink` map. Change the base to check which cells still follow it. |
| `rig.js` | `characterJoints` defines the shared skeleton. `characterRig` attaches visible geometry to named joints. The ears follow the hat under the head, the two patches follow the chest at `bib` and `pack`, and shoes follow the knees. `poseCharacter` drives the same joints for every outfit. Walking advances with the distance covered. The arms, knees and pack ease back to idle on stopping, and the wave uses the same arm and hand joints. |
| `world.js`, `designer.html` | The designer creates one draft entry in its own in-memory copy of the catalogue. Its mirror calls the game renderer’s `preview` with that ID, palette colours and 64 cells. The game world, saves, audio and story scripts stay inactive. |
| `life.js`, `homestead.js`, `profiles.js` | The wardrobe combines an owned hood with a Studio jacket. The workshop reads names and prices, and the save validator accepts owned IDs from the catalogue. The local store holds the purchased IDs. Changing an old entry would change what existing owners see. |

For an existing silhouette choose `long`, `round`, `point` or `fin`. A new silhouette needs an ear attachment in `rig.js`, pixel artwork in `flat.js`, the wardrobe drawing in `life.js`, the portrait in `illustrations.js` and the selector and sketch in `designer.html`. Register the new name in the allowed shapes in `build.py` and `qa/rig.test`. Keep the named joints and pose function shared. Rebuild after edits. Generated HTML is replaced on each build.

The build checks IDs in order, bilingual names, price, silhouette, palette, trim and every pattern cell before writing either HTML file. For a repeated ID, reopen the designer built with your most recent catalogue. Keep existing IDs unchanged.

建置前會檢查造型編號、名稱、價格、輪廓、顏色和 64 格圖案。若編號重複，請重開最新版本的造型工房，切勿更改現有編號。

## Offline check

With Node, Playwright and Chrome available, run `node qa/designer.cjs` from this folder after building. The check uses fresh offline browser contexts in 3D and forced fallback, blocks storage access and checks item mixing, look codes, editing, pose selection, sample copies, bilingual export, invalid fields and a narrow touch layout. Set `KITEPOST_DESIGNER` to check another copy.

## Check a release

Run these commands in the source folder after a catalogue change.

```sh
python3 build.py
node qa/play.cjs qa/lookbook-touch.test
node qa/play.cjs qa/lookbook-touch.test flat
node qa/play.cjs qa/lookbook-wear.test
node qa/play.cjs qa/lookbook-wear.test flat
node qa/lookbook.cjs
node qa/play.cjs qa/clothes-touch.test
node qa/play.cjs qa/clothes-touch.test flat
node qa/play.cjs qa/park.test
node qa/play.cjs qa/motion.test
node qa/play.cjs qa/rig.test
node qa/designer.cjs
node qa/new-skin.cjs
node qa/play.cjs qa/homestead.test
node qa/play.cjs qa/homestead.test flat
```

The rig test compares local transforms for every catalogue skin and six live characters in Sunwharf. It checks the parent of each joint, leg movement, waving, return to rest, colour rows on both surfaces and the rotation of the rear patch. The import test makes a temporary build under `output/`, adds a fifth outfit or the next available ID, buys it and checks the receipt, pattern and saved outfit in both renderers. It also reopens the rebuilt designer to verify the following ID.

**Attachment rules.** Coordinates are local to each named parent, with Y pointing up and Z forward. Put rigid decoration in a joint’s `bind` block so the renderer batches it once. For example, a badge belongs to the chest and a cuff belongs to the elbow. For an existing cut or hood, only the catalogue entry changes. A new moving attachment needs a parent in `characterJoints` and an absolute pose in `poseCharacter`. Keep the root placement and scale under the world or mirror’s control. The rig uses rigid pieces and supports joint rotation. Flexible cloth and weighted skin deformation would require a different mesh setup.

Run `node qa/outfit.cjs` to exercise local file export, reopening, validation and undo. Run `node qa/play.cjs qa/walkin.test` to check live gestures alongside the walking controls.
