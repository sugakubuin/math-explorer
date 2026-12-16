import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function Section2_3_3_1() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                「実数の完備性」という強固な土台を手に入れた我々は、いよいよ解析学の主役である「極限（極限操作）」の厳密な定式化に進みます。
                微分や積分といった操作は、すべて無限を扱う極限操作の特殊な形態です。本節では、最も基本的な極限である「実数列の収束」を厳密に定義し、その基本的な代数構造を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">数列の収束と発散の定義（<InlineMath math="\varepsilon" />-<InlineMath math="N" /> 論法）</h2>

            <p>
                高校数学の「限りなく近づく」という直感的な言葉を、「任意の小さな誤差範囲内に入る」という論理式（<InlineMath math="\forall" /> と <InlineMath math="\exists" /> の組み合わせ）に翻訳します。これが解析学の標準言語であるイプシロン・エヌ（<InlineMath math="\varepsilon" />-<InlineMath math="N" />）論法です。
            </p>

            <ContentBox type="definition" title="Definition 3.1-1 (数列の収束・極限値)">
                <p>
                    実数列 <InlineMath math="\{a_n\}_{n=1}^\infty" /> と実数 <InlineMath math="\alpha" /> について、以下の条件が成り立つとき、<strong>数列 <InlineMath math="\{a_n\}" /> は <InlineMath math="\alpha" /> に収束する（converge）</strong>といい、<InlineMath math="\displaystyle \lim_{n\to\infty} a_n = \alpha" /> と表す。
                </p>
                <BlockMath math="\forall \varepsilon > 0, \exists N \in \mathbb{N} \text{ s.t. } \forall n \ge N, |a_n - \alpha| < \varepsilon" />
                <p className="mt-2">
                    このとき <InlineMath math="\alpha" /> を数列 <InlineMath math="\{a_n\}" /> の<strong>極限値（limit）</strong>と呼ぶ。<br />
                    収束しない数列は<strong>発散する（diverge）</strong>と呼ばれる。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (収束の証明)">
                <p><InlineMath math="a_n = \dfrac{n + 1}{2n}" /> が <InlineMath math="\dfrac{1}{2}" /> に収束することを示す。<InlineMath math="\left|a_n - \dfrac{1}{2}\right| = \dfrac{1}{2n}" /> であるから、任意の <InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="N > \dfrac{1}{2\varepsilon}" /> となる自然数 <InlineMath math="N" /> をアルキメデスの原理（Theorem 2.4-1）により選べば、<InlineMath math="n \ge N" /> のとき</p>
                <BlockMath math="\left|a_n - \dfrac{1}{2}\right| = \dfrac{1}{2n} \le \dfrac{1}{2N} < \varepsilon" />
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<><InlineMath math="a_n=(n+1)/(2n)" /> は <InlineMath math="1/2" /> に収束する。<InlineMath math="\varepsilon=0.1" /> のとき、<InlineMath math="n\ge 6" /> の項はすべて <InlineMath math="1/2" /> の <InlineMath math="\varepsilon" /> 近傍に入る。</>}>
                <Fig3_1_1 />
            </Figure>

            <p className="leading-relaxed">発散の場合も確かめます。</p>

            <ContentBox type="example" title="Example 3.1-2 (発散の証明)">
                <p><InlineMath math="a_n = (-1)^n" /> が収束しないことを示す。ある <InlineMath math="\alpha" /> に収束すると仮定し、<InlineMath math="\varepsilon = 1/2" /> とおくと、ある <InlineMath math="N" /> があって <InlineMath math="n \ge N" /> ならば <InlineMath math="|a_n - \alpha| < 1/2" /> である。偶数 <InlineMath math="n \ge N" /> と奇数 <InlineMath math="n \ge N" /> をとれば <InlineMath math="|1 - \alpha| < 1/2" /> かつ <InlineMath math="|-1 - \alpha| < 1/2" /> となり、三角不等式から</p>
                <BlockMath math="2 = |1 - (-1)| \le |1 - \alpha| + |\alpha + 1| < 1" />
                <p className="mt-2">となって矛盾する。</p>
            </ContentBox>

            <p>
                「どんなに小さな誤差の許容範囲 <InlineMath math="\varepsilon" /> を他人が意地悪く設定してきたとしても、自分が『ある番号 <InlineMath math="N" />』以降をすべて指し示して、その番号以降はすべて誤差内に収まっていると必ず反論できる」というゲームに勝てるなら、極限は <InlineMath math="\alpha" /> だ、という意味です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極限の一意性</h2>

            <p>
                極限が存在するならば、それは必ず1つに定まります。「2つの異なる場所に同時に近づく」ことはありません。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (収束列の極限値は一意)">
                <p>
                    実数列 <InlineMath math="\{a_n\}" /> が <InlineMath math="\alpha" /> にも <InlineMath math="\beta" /> にも収束するならば、<InlineMath math="\alpha = \beta" /> である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    もし <InlineMath math="\alpha \neq \beta" /> だと仮定する。このとき、二点の距離は <InlineMath math="|\alpha - \beta| > 0" /> である。
                </p>
                <p className="mt-2">
                    ここで、互いの距離の半分を誤差の許容範囲 <InlineMath math="\varepsilon" /> として選ぶ。<br />
                    すなわち、<InlineMath math="\varepsilon = \frac{|\alpha - \beta|}{2} > 0" /> とする。
                </p>
                <p className="mt-2 text-slate-700 dark:text-slate-300 font-bold">[収束の定義を適用]</p>
                <p className="mt-2">
                    <InlineMath math="\{a_n\}" /> は <InlineMath math="\alpha" /> に収束するので、ある自然数 <InlineMath math="N_1" /> が存在して、<InlineMath math="n \ge N_1 \implies |a_n - \alpha| < \varepsilon" />。
                </p>
                <p className="mt-2">
                    同様に、<InlineMath math="\{a_n\}" /> は <InlineMath math="\beta" /> に収束するので、ある自然数 <InlineMath math="N_2" /> が存在して、<InlineMath math="n \ge N_2 \implies |a_n - \beta| < \varepsilon" />。
                </p>
                <p className="mt-2">
                    ここで、<InlineMath math="N = \max(N_1, N_2)" /> とする。<InlineMath math="n \ge N" /> なる <InlineMath math="n" /> を一つ選べば、上記2つの不等式が<strong>同時に</strong>成り立つ。
                </p>
                <p className="mt-2 text-slate-700 dark:text-slate-300 font-bold">[三角不等式による評価]</p>
                <p className="mt-2">
                    三角不等式 <InlineMath math="|x + y| \le |x| + |y|" /> を用いて <InlineMath math="\alpha" /> と <InlineMath math="\beta" /> の距離を評価する。間に無理やり項 <InlineMath math="a_n" /> を挟み込む。
                </p>
                <BlockMath math="|\alpha - \beta| = |\alpha - a_n + a_n - \beta| \le |\alpha - a_n| + |a_n - \beta|" />
                <p className="mt-2">
                    ここで同時に成り立つ不等式を使うと、
                </p>
                <BlockMath math="|a_n - \alpha| + |a_n - \beta| < \varepsilon + \varepsilon = 2\varepsilon" />
                <p className="mt-2">
                    しかし、最初に <InlineMath math="\varepsilon = \frac{|\alpha - \beta|}{2}" /> と定義したので、<InlineMath math="2\varepsilon = |\alpha - \beta|" /> である。<br />
                    つまり、
                    <BlockMath math="|\alpha - \beta| < |\alpha - \beta|" />
                    という自己矛盾を示す不等式が得られた。
                </p>
                <p className="mt-2">
                    したがって、最初の仮定 <InlineMath math="\alpha \neq \beta" /> は誤りであり、極限が存在するならば <InlineMath math="\alpha = \beta" /> でなければならない。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束列の有界性</h2>

            <p>
                収束する数列は、必ずある一定の有限な範囲に収まります。これは後に極限の四則演算を証明する際の重要な補題となります。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (収束列は有界)">
                <p>
                    収束する実数列は、必ず<strong>有界</strong>である。（すなわち、ある実数 <InlineMath math="M > 0" /> が存在して、すべての自然数 <InlineMath math="n" /> について <InlineMath math="|a_n| \le M" /> となる）。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="\displaystyle \lim_{n\to\infty} a_n = \alpha" /> とする。収束の定義で、特別な <InlineMath math="\varepsilon = 1" /> に対応する <InlineMath math="N" /> をとる。
                    すると、<InlineMath math="n \ge N" /> となるすべての <InlineMath math="n" /> について <InlineMath math="|a_n - \alpha| < 1" /> である。
                </p>
                <p className="mt-2">
                    逆向きの三角不等式（<InlineMath math="|x| - |y| \le |x - y|" />）より、
                    <BlockMath math="|a_n| - |\alpha| \le |a_n - \alpha| < 1 \implies |a_n| < |\alpha| + 1" />
                    が成り立つ。これで <strong>第 <InlineMath math="N" /> 項以降の項の大きさはすべて <InlineMath math="|\alpha| + 1" /> 未満</strong> であることがわかった。
                </p>
                <p className="mt-2">
                    残された項は <InlineMath math="a_1, a_2, \dots, a_{N-1}" /> の <strong>有限個</strong> だけである。<br />
                    有限個の数であれば、当然その中で最大の絶対値を見つけることができる。
                </p>
                <p className="mt-2">
                    そこで、定数 <InlineMath math="M" /> を次のように定義する。
                    <BlockMath math="M = \max\{|a_1|, |a_2|, \dots, |a_{N-1}|, |\alpha| + 1\}" />
                </p>
                <p className="mt-2">
                    この <InlineMath math="M" /> は、最初の有限個の項でも、<InlineMath math="N" /> 以降のすべて項でもカバーできる大きさを持つ。
                    したがって、すべての自然数 <InlineMath math="n" /> について <InlineMath math="|a_n| \le M" /> が成り立ち、数列は有界である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 3.1-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.1-3 (逆が成り立たない例)">
                <p><InlineMath math="a_n = (-1)^n" /> は <InlineMath math="|a_n| \le 1" /> で有界であるが収束しない（Example 3.1-2）。また、<InlineMath math="a_n = n" /> は有界でないから、Proposition 3.1-1 の対偶により収束しない。有界であっても収束するとは限らない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極限の代数演算</h2>

            <p>
                収束する数列同士の和、差、積、商をとった新しい数列も、また元の極限値の四則演算に収束します。極限操作と代数演算が「交換可能」であるという重要な性質です。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-2 (収束列の四則演算と極限)">
                <p>
                    <InlineMath math="\displaystyle \lim_{n\to\infty} a_n = \alpha" /> および <InlineMath math="\displaystyle \lim_{n\to\infty} b_n = \beta" /> であるとき、次が成り立つ。
                </p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                    <li>(1) <strong>和・差</strong>：<InlineMath math="\displaystyle \lim_{n\to\infty} (a_n \pm b_n) = \alpha \pm \beta" /></li>
                    <li>(2) <strong>スカラー倍</strong>：<InlineMath math="\displaystyle \lim_{n\to\infty} c a_n = c \alpha \quad (c \in \mathbb{R})" /></li>
                    <li>(3) <strong>積</strong>：<InlineMath math="\displaystyle \lim_{n\to\infty} (a_n b_n) = \alpha \beta" /></li>
                    <li>(4) <strong>商</strong>：<InlineMath math="\beta \neq 0" /> かつすべての <InlineMath math="n" /> で <InlineMath math="b_n \neq 0" /> ならば、<InlineMath math="\displaystyle \lim_{n\to\infty} \left(\frac{a_n}{b_n}\right) = \frac{\alpha}{\beta}" /></li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p className="mt-2 text-slate-700 dark:text-slate-300 font-bold">[和 (1) の証明]</p>
                <p className="mt-2">
                    任意の <InlineMath math="\varepsilon > 0" /> をとる。極限の定義より、
                    <ul className="list-disc list-inside mt-1 ml-4 space-y-1">
                        <li>ある <InlineMath math="N_1" /> が存在して、<InlineMath math="n \ge N_1 \implies |a_n - \alpha| < \frac{\varepsilon}{2}" /></li>
                        <li>ある <InlineMath math="N_2" /> が存在して、<InlineMath math="n \ge N_2 \implies |b_n - \beta| < \frac{\varepsilon}{2}" /></li>
                    </ul>
                    <InlineMath math="N = \max(N_1, N_2)" /> とおく。<InlineMath math="n \ge N" /> のとき、三角不等式より、
                    <BlockMath math="\begin{aligned} |(a_n + b_n) - (\alpha + \beta)| &= |(a_n - \alpha) + (b_n - \beta)| \\ &\le |a_n - \alpha| + |b_n - \beta| \\ &< \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon \end{aligned}" />
                    よって、和は <InlineMath math="\alpha + \beta" /> に収束する。（差も同様）
                </p>

                <p className="mt-4 text-slate-700 dark:text-slate-300 font-bold">[積 (3) の証明]</p>
                <p className="mt-2">
                    うまく変形して、「数列の有界性」を利用する。
                    <BlockMath math="\begin{aligned} |a_n b_n - \alpha \beta| &= |a_n b_n - a_n \beta + a_n \beta - \alpha \beta| \\ &\le |a_n||b_n - \beta| + |\beta||a_n - \alpha| \end{aligned}" />
                </p>
                <p className="mt-2">
                    <strong>Proposition 3.1-1</strong> より <InlineMath math="\{a_n\}" /> は有界なので、ある <InlineMath math="M > 0" /> が存在して <InlineMath math="|a_n| \le M" />。<br />
                    ここで <InlineMath math="K = \max(M, |\beta|) > 0" /> とおく。
                    <BlockMath math="|a_n b_n - \alpha \beta| \le K|b_n - \beta| + K|a_n - \alpha|" />
                </p>
                <p className="mt-2">任意の <InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="a_n \to \alpha, b_n \to \beta" /> であるため、<br />
                    ある <InlineMath math="N_1" /> で</p>
                <BlockMath math="n \ge N_1 \implies |a_n - \alpha| < \frac{\varepsilon}{2K}" />
                <p className="mt-2">ある <InlineMath math="N_2" /> で</p>
                <BlockMath math="n \ge N_2 \implies |b_n - \beta| < \frac{\varepsilon}{2K}" />
                <p className="mt-2">とできる。</p>
                <p className="mt-2">
                    <InlineMath math="N = \max(N_1, N_2)" /> をとれば、<InlineMath math="n \ge N" /> において
                    <BlockMath math="|a_n b_n - \alpha \beta| \le K\left(\frac{\varepsilon}{2K}\right) + K\left(\frac{\varepsilon}{2K}\right) = \varepsilon" />
                    となり、積は <InlineMath math="\alpha \beta" /> に収束する。（商の証明も同様の手法に「分母が0から離れていること」を示す補題を追加して証明されるが省略する）
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 3.1-2 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 3.1-4 (有理式の極限)">
                <p><InlineMath math="a_n = \dfrac{3n^2 + n}{n^2 + 1}" /> は、分母分子を <InlineMath math="n^2" /> で割ると <InlineMath math="a_n = \dfrac{3 + 1/n}{1 + 1/n^2}" /> となる。<InlineMath math="1/n \to 0" />、<InlineMath math="1/n^2 \to 0" /> であるから、Theorem 3.1-2 により <InlineMath math="a_n \to \dfrac{3 + 0}{1 + 0} = 3" /> となる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">不等式と極限</h2>

            <p>
                収束列に関する不等式の扱いを整理します。複雑な数列の極限を、収束先がわかっている数列で挟んで求める「はさみうちの原理」は、極限計算の基本的な道具です。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-3 (はさみうちの原理)">
                <p>実数列 <InlineMath math="\{a_n\}, \{b_n\}, \{c_n\}" /> が <InlineMath math="a_n \le c_n \le b_n" /> をみたし、<InlineMath math="a_n \to \alpha" />、<InlineMath math="b_n \to \alpha" /> ならば、<InlineMath math="c_n \to \alpha" /> である。また、<InlineMath math="a_n \to \alpha" />、<InlineMath math="b_n \to \beta" /> かつ <InlineMath math="a_n \le b_n" /> ならば <InlineMath math="\alpha \le \beta" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> とする。<InlineMath math="n \ge N_1" /> のとき <InlineMath math="|a_n - \alpha| < \varepsilon" />、<InlineMath math="n \ge N_2" /> のとき <InlineMath math="|b_n - \alpha| < \varepsilon" /> となる <InlineMath math="N_1, N_2" /> をとり、<InlineMath math="N = \max\{N_1, N_2\}" /> とおく。<InlineMath math="n \ge N" /> のとき</p>
                <BlockMath math="\alpha - \varepsilon < a_n \le c_n \le b_n < \alpha + \varepsilon" />
                <p className="mt-2">であるから <InlineMath math="|c_n - \alpha| < \varepsilon" /> となる。</p>
                <p className="mt-2">後半は背理法による。<InlineMath math="\alpha > \beta" /> と仮定して <InlineMath math="\varepsilon = (\alpha - \beta)/2" /> とすると、十分大きな <InlineMath math="n" /> で</p>
                <BlockMath math="a_n > \alpha - \varepsilon = \beta + \varepsilon > b_n" />
                <p className="mt-2">となり、<InlineMath math="a_n \le b_n" /> に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 3.1-3 が実際にどう働くかを、次の例で確認します。
            </p>

            <ContentBox type="example" title={<span>Example 3.1-5 (<InlineMath math="\sqrt[n]{n} \to 1" /> の証明)</span>}>
                <p><InlineMath math="n \ge 2" /> に対して <InlineMath math="\sqrt[n]{n} = 1 + h_n" />（<InlineMath math="h_n \ge 0" />）とおくと、二項定理により</p>
                <BlockMath math="n = (1 + h_n)^n \ge 1 + \dfrac{n(n-1)}{2}h_n^2 \ge \dfrac{n(n-1)}{2}h_n^2" />
                <p className="mt-2">である。これより <InlineMath math="h_n^2 \le \dfrac{2}{n - 1}" />、すなわち <InlineMath math="0 \le h_n \le \sqrt{\dfrac{2}{n-1}}" /> を得る。右辺は <InlineMath math="0" /> に収束するので、はさみうちの原理により <InlineMath math="h_n \to 0" />、すなわち <InlineMath math="\sqrt[n]{n} \to 1" /> となる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-6 (等比数列の極限)">
                <p><InlineMath math="|r| < 1" /> のとき <InlineMath math="r^n \to 0" /> を示す。<InlineMath math="r = 0" /> は明らかであるから <InlineMath math="r \neq 0" /> とし、<InlineMath math="|r| = 1/(1 + h)" />（<InlineMath math="h > 0" />）と書く。二項定理により <InlineMath math="(1 + h)^n \ge 1 + nh > nh" /> であるから <InlineMath math="0 \le |r^n| < \dfrac{1}{nh}" /> となる。右辺は <InlineMath math="0" /> に収束するので、はさみうちの原理により <InlineMath math="r^n \to 0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">無限大への発散</h2>

            <p>
                数列が収束しなくても、限りなく大きくなる、という振る舞いは「<InlineMath math="\infty" /> に収束する」という言葉で整理しておくと便利です。極限値として有限の値を要求しない形の定義を述べます。
            </p>

            <ContentBox type="definition" title="Definition 3.1-2 (無限大への発散（divergence to infinity）)">
                <p>実数列 <InlineMath math="\{a_n\}" /> が <InlineMath math="\infty" /> に発散するとは、任意の実数 <InlineMath math="M" /> に対してある <InlineMath math="N" /> が存在し、<InlineMath math="n \ge N" /> ならば <InlineMath math="a_n > M" /> となることをいい、<InlineMath math="a_n \to \infty" /> と書く。<InlineMath math="-\infty" /> への発散も同様に <InlineMath math="a_n < -M" /> で定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-7 (無限大への発散の確認)">
                <p><InlineMath math="a_n = n^2" /> は、<InlineMath math="M > 0" /> に対して <InlineMath math="N > \sqrt{M}" /> とすれば、<InlineMath math="n \ge N" /> のとき <InlineMath math="a_n = n^2 > M" /> となるので、<InlineMath math="a_n \to \infty" /> である。また、<InlineMath math="a_n > 0" /> で <InlineMath math="a_n \to \infty" /> ならば <InlineMath math="1/a_n \to 0" /> である。実際、<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="M = 1/\varepsilon" /> をとると、十分大きな <InlineMath math="n" /> で <InlineMath math="a_n > 1/\varepsilon" />、すなわち <InlineMath math="0 < 1/a_n < \varepsilon" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例に関連して、「収束の定義の読み方」について補足しておきます。
            </p>

            <ContentBox type="remark" title="収束の定義の読み方">
                <p><InlineMath math="\varepsilon" />-<InlineMath math="N" /> 論法では、先に <InlineMath math="\varepsilon" /> を与えられてから <InlineMath math="N" /> を探します。<InlineMath math="N" /> は一般に <InlineMath math="\varepsilon" /> に依存し、<InlineMath math="\varepsilon" /> を小さくするほど大きな <InlineMath math="N" /> が必要になります。「十分先の項はすべて <InlineMath math="a" /> の近くにある」という状態を、量化子の順序で正確に述べたものです。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでで、この節では「数列の収束と発散の定義」について見てきました。最後に、要点をまとめておきます。次の §3.2 では「部分列と集積点」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>数列の収束は、<InlineMath math="\varepsilon" />-<InlineMath math="N" />論法を用いて「どんな微小な誤差 <InlineMath math="\varepsilon" /> に対しても、ある番号 <InlineMath math="N" /> 以降は必ずその誤差内に留まる」と定義される。</li>
                    <li>極限値が存在すれば、それはただ1つに定まる。</li>
                    <li>収束する数列は必ず有界である（有限の範囲に収まる）。</li>
                    <li>収束関数列の極限は、和・差・積・商の代数演算と交換可能である。</li>
                    <li>はさみうちの原理（Theorem 3.1-3）と、無限大への発散の定義 (Definition 3.1-2) により、極限計算の基本的な道具が揃う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
