import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4174 } from '../figures/Figures';

export default function StoppingTimesStrongMarkov() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">「初めて原点に戻った後、連鎖はどう動くか」という問いを考えます。原点に戻った時点で、過去を忘れて原点から改めて出発すると考えたくなります。しかし、この時刻はランダムなので、固定した時刻のマルコフ性だけからは結論できません。</p>

            <p className="leading-relaxed">どんなランダムな時刻でもよいわけではありません。たとえば「最後に原点を訪れる時刻」の後では、二度と原点に戻らないという条件がつくので、同じようには動きません。正しい時刻の条件が停止時刻です。この節の結果は、第2章以降のほぼすべての議論で使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マルコフ性の一般形と停止時刻</h2>

            <p className="leading-relaxed">まず、固定した時刻のマルコフ性を、未来全体についての主張に拡張します。時刻 <InlineMath math="n" /> までの情報を表す <InlineMath math="\sigma" />-加法族を <InlineMath math="\mathcal{F}_n = \sigma(X_0, \ldots, X_n)" /> とします。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (マルコフ性の一般形)">
                <p><InlineMath math="A \in \mathcal{F}_n" /> は <InlineMath math="\lbrace X_n = x \rbrace" /> に含まれるとする。<InlineMath math="B" /> を状態の列の空間の可測集合とすると、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\mathbb{P}(A \cap \lbrace (X_{n+k})_{k \geq 0} \in B \rbrace) \\ &\quad = \mathbb{P}(A) \, \mathbb{P}_x((X_k)_{k \geq 0} \in B) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A" /> が <InlineMath math="\lbrace X_0 = x_0, \ldots, X_n = x \rbrace" /> の形で、<InlineMath math="B" /> が <InlineMath math="\lbrace y_0 = z_0, \ldots, y_m = z_m \rbrace" /> の形の場合を示す。<InlineMath math="z_0 \neq x" /> なら両辺は <InlineMath math="0" /> である。<InlineMath math="z_0 = x" /> なら、Theorem 1.1-1 の積は、過去の部分の積と <InlineMath math="p(x, z_1) \cdots p(z_{m-1}, z_m)" /> に分かれ、等式が成り立つ。</p>
                <p className="mt-2">一般の <InlineMath math="A" /> は上の形の事象の互いに交わらない和である。<InlineMath math="B" /> については、両辺が <InlineMath math="B" /> の有限測度で、有限個の座標を指定する集合は共通部分をとる操作で閉じ、全体を生成する。測度の一意性定理から、すべての可測集合で一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明では、経路の確率が積の形をしていることを使いました。時刻 <InlineMath math="n" /> の状態を固定すると、積は過去だけを含む部分と未来だけを含む部分に分かれます。簡単な予報の例で確認します。</p>

            <ContentBox type="example" title="Example 1.4-1 (2日目以降の予報)">
                <p>天気のモデルで、3日目が晴れであると分かっていれば、4日目と5日目がともに雨になる確率は、それ以前の天気によらず <InlineMath math="0.2 \cdot 0.6 = 0.12" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、時刻そのものがランダムな場合を考えます。条件は、その時刻が来たかどうかを、その時点までの情報で判断できることです。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (停止時刻)">
                <p><InlineMath math="\lbrace 0, 1, 2, \ldots \rbrace \cup \lbrace \infty \rbrace" /> に値をとる確率変数 <InlineMath math="T" /> が、すべての <InlineMath math="n" /> で <InlineMath math="\lbrace T = n \rbrace \in \mathcal{F}_n" /> を満たすとき、<InlineMath math="T" /> を<b>停止時刻</b>（stopping time）、または<b>マルコフ時刻</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-2 (到達時刻)">
                <p><InlineMath math="A \subset S" /> への<b>到達時刻</b> <InlineMath math="H_A = \inf \lbrace n \geq 0 \mid X_n \in A \rbrace" /> は、<InlineMath math="\lbrace H_A = n \rbrace" /> が <InlineMath math="X_0, \ldots, X_n" /> だけで書けるので停止時刻である。一方、最後に <InlineMath math="A" /> にいる時刻は、未来を見ないと分からないので停止時刻ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">定義の条件は、賭けをやめる時期を決める規則のようなものです。未来を知らずに決められる規則だけが停止時刻です。時刻 <InlineMath math="1" /> 以降で状態 <InlineMath math="x" /> を初めて訪れる時刻 <InlineMath math="T_x = \inf \lbrace n \geq 1 \mid X_n = x \rbrace" /> も停止時刻で、次章で中心的な役割を果たします。</p>

            <Figure label="Figure 1.4-1" caption={<>整数上の経路の例。状態2に初めて到達する時刻が停止時刻で、その後は2から出発する新しい連鎖とみなせる。</>}>
                <Fig4174 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">強マルコフ性</h2>

            <p className="leading-relaxed">停止時刻までの情報を表す <InlineMath math="\sigma" />-加法族を定めます。事象 <InlineMath math="A" /> が、すべての <InlineMath math="n" /> で <InlineMath math="A \cap \lbrace T = n \rbrace \in \mathcal{F}_n" /> を満たすもの全体を <InlineMath math="\mathcal{F}_T" /> と書きます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (強マルコフ性)">
                <p><InlineMath math="T" /> を停止時刻、<InlineMath math="A \in \mathcal{F}_T" /> を <InlineMath math="\lbrace T < \infty, X_T = x \rbrace" /> に含まれる事象とする。状態の列の可測集合 <InlineMath math="B" /> に対して、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\mathbb{P}(A \cap \lbrace (X_{T+k})_{k \geq 0} \in B \rbrace) \\ &\quad = \mathbb{P}(A) \, \mathbb{P}_x((X_k)_{k \geq 0} \in B) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A_n = A \cap \lbrace T = n \rbrace" /> とおく。<InlineMath math="A_n \in \mathcal{F}_n" /> で、<InlineMath math="A_n" /> の上では <InlineMath math="X_n = x" /> である。Theorem 1.4-1 より</p>
                <BlockMath math="\begin{aligned} &\mathbb{P}(A_n \cap \lbrace (X_{n+k}) \in B \rbrace) \\ &\quad = \mathbb{P}(A_n) \, \mathbb{P}_x((X_k) \in B) \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="A" /> は <InlineMath math="A_n" /> の互いに交わらない和だから、<InlineMath math="n" /> について足し合わせれば主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">強マルコフ性の証明は、ランダムな時刻を、その値ごとに固定時刻へ分割するというものです。分割した各事象が時刻 <InlineMath math="n" /> までの情報で定まることに、停止時刻の定義が使われています。帰還時刻への応用を見ます。</p>

            <ContentBox type="example" title="Example 1.4-3 (原点に戻った後)">
                <p>単純ランダムウォークを原点から出発させ、<InlineMath math="T" /> を最初の帰還時刻とする。<InlineMath math="T < \infty" /> という条件のもとで、<InlineMath math="T" /> の後に再び戻るまでの時間は、<InlineMath math="T" /> と独立で、<InlineMath math="T" /> と同じ分布をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">この例の考えを繰り返すと、連鎖の経路は、同じ状態への帰還で区切られた独立な断片に分けられます。この分解は、第2章の再帰性と第3章のエルゴード定理の鍵になります。</p>

            <ContentBox type="example" title="Example 1.4-4 (停止時刻でない場合)">
                <p>2状態の連鎖で、次に雨になる日の前日を <InlineMath math="T" /> とする。<InlineMath math="X_T" /> は晴れでも、翌日は必ず雨になる。<InlineMath math="T" /> は翌日を見て決めているので停止時刻でなく、結論は成り立たない。</p>
            </ContentBox>

            <p className="leading-relaxed">停止時刻の条件が本質的であることが分かります。これで第1章の準備は終わりです。次の章では、状態を行き来のできる組に分け、何度も戻ってくるかどうかを調べます。</p>

            <ContentBox type="remark" title="選択停止と賭けの戦略">
                <p>停止時刻は、賭博の「いつやめるか」という戦略を数学にしたものです。未来を見ない戦略では、公平な賭けの期待値を変えられないことを、第4章でマルチンゲールを使って証明します。</p>
            </ContentBox>

            <p className="leading-relaxed">停止時刻と強マルコフ性を組にして使うと、複雑に見える長時間の振る舞いを、同じ出発点からの繰り返しに分解できます。次章の再帰性の議論は、この分解そのものです。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>現在の状態を与えると、未来は過去と独立である（Theorem 1.4-1）。</li>
                    <li>停止時刻は、その時点までの情報で到来が判定できる時刻である。</li>
                    <li>停止時刻の後も、そのときの状態から出発する連鎖になる（強マルコフ性）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
