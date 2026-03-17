const delay = ms => new Promise(res => setTimeout(res, ms));

function click(el) {
  el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
}

async function undoRepost(tweet) {
  const undoBtn = tweet.querySelector('[data-testid="unretweet"]');
  if (!undoBtn) return false;

  click(undoBtn);
  await delay(500);

  // handle confirm popup if it exists
  const confirm = document.querySelector('[data-testid="unretweetConfirm"]');
  if (confirm) {
    click(confirm);
  }

  console.log("Unretweeted");
  return true;
}

async function forceUndo(tweet) {
  const rtBtn = tweet.querySelector('[data-testid="retweet"]');
  if (!rtBtn) return false;

  click(rtBtn);
  await delay(500);

  const confirm = document.querySelector('[data-testid="retweetConfirm"]');
  if (confirm) click(confirm);

  await delay(500);
  return undoRepost(tweet);
}

(async () => {
  let total = 0;

  while (true) {
    const tweets = document.querySelectorAll('article');

    for (const tweet of tweets) {
      tweet.scrollIntoView({ block: "center" });
      await delay(500);

      const didUndo = await undoRepost(tweet);

      if (!didUndo) {
        await forceUndo(tweet);
      }

      total++;
      console.log(`Processed: ${total}`);
      await delay(1200);
    }

    console.log("Scrolling...");
    window.scrollBy(0, 2000);
    await delay(3000);
  }
})();
