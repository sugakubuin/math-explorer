import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1, Fig1_1_2 } from '../figures/Figures';

export default function LimitOfSequence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            {/* Intro */}
            <div className="border border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800 rounded p-4 mb-8">
                <h3 className="font-bold text-red-800 dark:text-red-300 mb-2">微積分学とはどのような学問か</h3>
                <p>
                    微積分学は、<strong>変化</strong>と<strong>蓄積</strong>を数学的に記述するための言語です。
                    物体の速度・加速度、曲線の面積、熱の伝わり方、電気回路の応答——
                    自然科学・工学・経済学のいたるところで、「瞬間の変化率」と「連続的な和」を
                    扱う必要が生じます。それを担うのが<strong>微分</strong>と<strong>積分</strong>です。
                </p>
                <p className="mt-2">
                    その根底にある概念が<strong>極限</strong>（limit）です。
                    「限りなく近づく」という直感を数学的に扱う道具を、本章で整えます。
                    この科目では、極限を「限りなく近づく」という直観的な意味で扱い、計算と直感を重視します。
                    極限の厳密な定義（<InlineMath math="\varepsilon\text{-}\delta" /> 論法、<InlineMath math="\varepsilon\text{-}N" /> 論法）による理論は、微分積分学IIと実解析で扱います。
                </p>
            </div>

            <p>
                高校数学でも数列の極限は登場しましたが、大学ではより体系的に整理し直します。
                まず「数列とは何か」を定義し、「収束・発散」という概念を明確にしたうえで、
                極限の計算規則を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* 1. 数列 */}
            <h2 className="text-2xl font-bold mt-8 mb-6">数列</h2>
            <p>
                数列とは、その名の通り「数が列になったもの」ですが、数学的には自然数に値を割り当てる対応として捉えるとすっきりします。
                つまり、「1番目はこれ、2番目はこれ……」と番号ごとに値が割り当てられている状態です。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 （数列）">
                <p>
                    各自然数 <InlineMath math="n = 1, 2, 3, \ldots" /> に実数 <InlineMath math="a_n" /> を1つずつ対応させたもの（自然数全体からの写像）を<strong>数列</strong>（sequence）といい、
                    <InlineMath math="\{a_n\}" />、<InlineMath math="\{a_n\}_{n=1}^{\infty}" />、<InlineMath math="(a_n)" /> などと書く。
                    <InlineMath math="a_n" /> を第 <InlineMath math="n" /> 項、<InlineMath math="n" /> の式で表した <InlineMath math="a_n" /> を<strong>一般項</strong>という。
                </p>
                <BlockMath math="\{a_n\} = a_1, a_2, a_3, \ldots, a_n, \ldots" />
            </ContentBox>

            <p className="mt-4">
                一般項 <InlineMath math="a_n" /> が <InlineMath math="n" /> の式で与えられると、どのような数列か具体的にイメージしやすくなります。
            </p>

            <ContentBox type="example" title="Example 1.1-1">
                <p>具体的な数列の例を挙げる。</p>
                <div className="overflow-x-auto my-4">
                    <table className="min-w-full text-sm text-left text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                        <thead className="text-xs text-slate-700 bg-slate-50 dark:bg-slate-700 dark:text-slate-200">
                            <tr>
                                <th className="px-6 py-3 border border-slate-200 dark:border-slate-600">一般項 <InlineMath math="a_n" /></th>
                                <th className="px-6 py-3 border border-slate-200 dark:border-slate-600"><InlineMath math="a_1" /></th>
                                <th className="px-6 py-3 border border-slate-200 dark:border-slate-600"><InlineMath math="a_2" /></th>
                                <th className="px-6 py-3 border border-slate-200 dark:border-slate-600"><InlineMath math="a_3" /></th>
                                <th className="px-6 py-3 border border-slate-200 dark:border-slate-600"><InlineMath math="\cdots" /></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="bg-white border-b dark:bg-slate-800 dark:border-slate-700">
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="\dfrac{1}{n}" /></td>
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="1" /></td>
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="1/2" /></td>
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="1/3" /></td>
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="\cdots" /></td>
                            </tr>
                            <tr className="bg-white border-b dark:bg-slate-800 dark:border-slate-700">
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="\dfrac{n}{n+1}" /></td>
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="1/2" /></td>
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="2/3" /></td>
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="3/4" /></td>
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="\cdots" /></td>
                            </tr>
                            <tr className="bg-white border-b dark:bg-slate-800 dark:border-slate-700">
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="(-1)^n" /></td>
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="-1" /></td>
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="1" /></td>
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="-1" /></td>
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="\cdots" /></td>
                            </tr>
                            <tr className="bg-white border-b dark:bg-slate-800 dark:border-slate-700">
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="2^n" /></td>
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="2" /></td>
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="4" /></td>
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="8" /></td>
                                <td className="px-6 py-4 border border-slate-200 dark:border-slate-600"><InlineMath math="\cdots" /></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p>
                    <InlineMath math="\{1/n\}" /> はどんどん小さくなって <InlineMath math="0" /> に近づきそうである。<InlineMath math="\{(-1)^n\}" /> は <InlineMath math="-1" /> と <InlineMath math="1" /> を交互にとる。
                </p>
            </ContentBox>

            {/* 2. 収束と極限値 */}
            <p className="leading-relaxed">表を見ると、数列によって番号が大きくなったときのふるまいが大きく違います。このふるまいを言葉にするのが、次の収束の概念です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">収束と極限値</h2>
            <p>
                数列の先の方が、ある決まった値に近づいていく現象を数式で表現しましょう。
            </p>

            <ContentBox type="definition" title="Definition 1.1-2 （収束・極限値）">
                <p>
                    <InlineMath math="n" /> を限りなく大きくする（<InlineMath math="n \to \infty" /> と書く）とき、<InlineMath math="a_n" /> が一定の実数 <InlineMath math="\alpha" /> に限りなく近づくならば、数列 <InlineMath math="\{a_n\}" /> は <InlineMath math="\alpha" /> に<strong>収束する</strong>（converge）といい、
                </p>
                <BlockMath math="\lim_{n \to \infty} a_n = \alpha" />
                <p>または</p>
                <BlockMath math="a_n \to \alpha \quad (n \to \infty)" />
                <p>
                    と書く。このとき <InlineMath math="\alpha" /> を <InlineMath math="\{a_n\}" /> の<strong>極限値</strong>（limit）という。
                    「限りなく近づく」とは、<InlineMath math="a_n" /> と <InlineMath math="\alpha" /> の差 <InlineMath math="|a_n - \alpha|" /> が、どんなに小さい正の数を決めても、<InlineMath math="n" /> が十分大きければそれより小さくなることをいう。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 （収束する数列）">
                <p>
                    <InlineMath math="a_n = \dfrac{n}{n+1}" /> とする。<InlineMath math="a_n = 1 - \dfrac{1}{n+1}" /> なので、<InlineMath math="1" /> との差は
                </p>
                <BlockMath math="|a_n - 1| = \frac{1}{n+1}" />
                <p>
                    である。例えば <InlineMath math="n \geq 1000" /> なら差は <InlineMath math="1/1001" /> 以下、<InlineMath math="n \geq 10^6" /> なら <InlineMath math="1/(10^6 + 1)" /> 以下になる。
                    どんなに小さい正の数を決めても、<InlineMath math="n" /> を十分大きくとれば差はそれより小さくなるので、<InlineMath math="\displaystyle \lim_{n \to \infty} a_n = 1" /> である。
                </p>
                <p>
                    一方、<InlineMath math="(-1)^n" /> は <InlineMath math="-1" /> と <InlineMath math="1" /> を交互にとるので、どの1つの値にも近づかない。この数列は収束しない。
                </p>
            </ContentBox>

            <p className="leading-relaxed">差がどんどん小さくなる様子は、図で見るとわかりやすくなります。下の図の帯の幅 <InlineMath math="\varepsilon" />（イプシロン）は、上の定義の「どんなに小さい正の数」にあたります。</p>

            <Figure label="Figure 1.1-1" caption={<>収束する数列のイメージ。番号 N より先の項は、すべて、極限値 <InlineMath math="\alpha" /> のまわりの帯（幅 <InlineMath math="\varepsilon" />）に入る。</>}>
                <Fig1_1_1 />
            </Figure>

            <p className="leading-relaxed">この科目では、収束をこの直観的な意味で扱います。厳密さとの関係を、ここで確認しておきます。</p>

            <ContentBox type="remark" title="直観的な定義と厳密な定義">
                <p>
                    Definition 1.1-2 の「どんなに小さい正の数を決めても、十分大きな <InlineMath math="n" /> で差がそれより小さくなる」という言い方を、記号 <InlineMath math="\varepsilon" />（正の数）と <InlineMath math="N" />（番号）を使って正確に書いたものを <InlineMath math="\varepsilon\text{-}N" /> 論法といいます。
                    この科目では、極限についての定理を、この直観的な意味に基づく説明で示します。
                    数列の収束の厳密な定義と、それに基づく証明は実解析で、関数の極限の厳密な扱い（<InlineMath math="\varepsilon\text{-}\delta" /> 論法）は微分積分学IIで学びます。
                </p>
            </ContentBox>


            {/* 3. 基本的な極限の公式 */}
            <p className="leading-relaxed">定義を確かめたので、次は計算の道具をそろえます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">基本的な極限の公式</h2>

            <p>
                極限の計算では、すべての問題を定義に戻って考えるのは大変です。
                そこで、「明らかに <InlineMath math="0" /> になる」ものなどを公式としてまとめ、それを積み木のように組み合わせて複雑な極限を計算します。
            </p>

            <ContentBox type="theorem" title="Theorem 1.1-1 （基本極限公式）">
                <p><InlineMath math="k > 0" />、<InlineMath math="c" /> を実数の定数とすると、次が成り立つ。</p>
                <BlockMath math="
                    \begin{aligned}
                    \lim_{n\to\infty}\frac{1}{n} &= 0, \\
                    \lim_{n\to\infty}\frac{1}{n^k} &= 0, \\
                    \lim_{n\to\infty}c &= c
                    \end{aligned}
                " />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    小さい正の数 <InlineMath math="\varepsilon" /> を1つ決める。<InlineMath math="n > 1/\varepsilon" /> ならば <InlineMath math="0 < 1/n < \varepsilon" /> である。
                    どんなに小さい <InlineMath math="\varepsilon" /> に対しても、十分大きな <InlineMath math="n" /> でこれが成り立つので、<InlineMath math="1/n \to 0" /> である。
                </p>
                <p>
                    同様に、<InlineMath math="n > (1/\varepsilon)^{1/k}" /> ならば <InlineMath math="n^k > 1/\varepsilon" />、すなわち <InlineMath math="0 < 1/n^k < \varepsilon" /> である（<InlineMath math="k > 0" /> なので <InlineMath math="x^k" /> は <InlineMath math="x > 0" /> で増加する）。よって <InlineMath math="1/n^k \to 0" /> である。
                </p>
                <p>
                    最後に、すべての項が <InlineMath math="c" /> である数列は、<InlineMath math="c" /> との差が常に <InlineMath math="0" /> なので <InlineMath math="c" /> に収束する。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            {/* 4. 極限の計算法則 */}
            <p className="leading-relaxed">基本の部品がそろったので、それらを組み合わせる規則を述べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">極限の計算法則</h2>
            <p>
                収束する数列であれば、足し算や掛け算をしても、極限値も同じように計算できます。
                これにより、複雑な式をパーツごとに分解して極限を求められるようになります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-1 （極限の四則演算）">
                <p>
                    <InlineMath math="\displaystyle \lim_{n\to\infty} a_n = \alpha" />、<InlineMath math="\displaystyle \lim_{n\to\infty} b_n = \beta" /> とし、<InlineMath math="c" /> を定数とする。このとき次が成り立つ。
                </p>
                <BlockMath math="
                    \begin{aligned}
                    \lim_{n\to\infty} (a_n \pm b_n) &= \alpha \pm \beta, \\
                    \lim_{n\to\infty} c\,a_n &= c\,\alpha, \\
                    \lim_{n\to\infty} a_n b_n &= \alpha \beta
                    \end{aligned}
                " />
                <p>さらに、<InlineMath math="\beta \neq 0" /> かつすべての <InlineMath math="n" /> で <InlineMath math="b_n \neq 0" /> ならば、次が成り立つ。</p>
                <BlockMath math="\lim_{n\to\infty} \frac{a_n}{b_n} = \frac{\alpha}{\beta}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    誤差を <InlineMath math="e_n = a_n - \alpha" />、<InlineMath math="f_n = b_n - \beta" /> とおくと、仮定は <InlineMath math="e_n \to 0" />、<InlineMath math="f_n \to 0" /> である。
                    0 に近づく数どうしの和や、0 に近づく数と決まった数との積は、やはり 0 に近づく。また、0 に近づく数どうしの積も 0 に近づく（たとえば <InlineMath math="|e_n| \le 1" /> となる十分大きな <InlineMath math="n" /> では、<InlineMath math="|e_n f_n| \le |f_n|" /> である）。これを使う。
                </p>
                <p>
                    和と差は <InlineMath math="(a_n \pm b_n) - (\alpha \pm \beta) = e_n \pm f_n \to 0" />、スカラー倍は <InlineMath math="c\,a_n - c\,\alpha = c\,e_n \to 0" /> である。
                    積は、<InlineMath math="a_n = \alpha + e_n" />、<InlineMath math="b_n = \beta + f_n" /> を代入して
                </p>
                <BlockMath math="a_n b_n - \alpha\beta = \alpha f_n + \beta e_n + e_n f_n" />
                <p>
                    であり、右辺の3項はどれも 0 に近づく。
                </p>
                <p>
                    商は、まず <InlineMath math="1/b_n \to 1/\beta" /> を示す。<InlineMath math="b_n \to \beta \neq 0" /> なので、十分大きな <InlineMath math="n" /> では <InlineMath math="|b_n| \geq |\beta|/2" /> である。このとき
                </p>
                <BlockMath math="\left| \frac{1}{b_n} - \frac{1}{\beta} \right| = \frac{|f_n|}{|b_n|\,|\beta|} \leq \frac{2|f_n|}{|\beta|^2}" />
                <p>
                    となり、右辺は 0 に近づく。あとは積の場合を <InlineMath math="a_n \cdot (1/b_n)" /> に使えばよい。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題には、使える場面に条件があります。条件を忘れると誤った答えにたどり着くので、注意点を確認しておきます。</p>

            <ContentBox type="remark" title="不定形">
                <p>
                    この法則が使えるのは、<strong>個々の数列が収束しているときだけ</strong>です。
                    例えば <InlineMath math="\infty - \infty" /> や <InlineMath math="0/0" />、<InlineMath math="\infty/\infty" /> の形になるときは、この法則は使えません。このような形を<strong>不定形</strong>といいます。
                    その場合は式変形をして、収束する形を作り出す必要があります。
                </p>
            </ContentBox>


            {/* 5. 有理式の極限 */}
            <h2 className="text-2xl font-bold mt-8 mb-6">有理式の極限</h2>
            <p>
                分数の形をした数列（有理式）の極限を求める定石は、<strong>「分母の最高次の項で分母・分子を割る」</strong>ことです。
                これによって、<InlineMath math="1/n^k \to 0" /> の形を作り出し、Theorem 1.1-1 を適用します。
            </p>

            <ContentBox type="corollary" title="Corollary 1.1-1 （有理式の極限）">
                <p>
                    <InlineMath math="P(n)" /> を最高次の係数が <InlineMath math="a" /> の <InlineMath math="p" /> 次多項式、<InlineMath math="Q(n)" /> を最高次の係数が <InlineMath math="b" /> の <InlineMath math="q" /> 次多項式とし、すべての <InlineMath math="n" /> で <InlineMath math="Q(n) \neq 0" /> とする。このとき <InlineMath math="\displaystyle \lim_{n\to\infty} \frac{P(n)}{Q(n)}" /> は次のようになる。
                </p>
                <ul className="list-disc pl-6 space-y-1 mt-2">
                    <li><InlineMath math="p > q" />（分子の方が次数が高い）のとき、<InlineMath math="a/b > 0" /> なら <InlineMath math="+\infty" />、<InlineMath math="a/b < 0" /> なら <InlineMath math="-\infty" /> に発散する。</li>
                    <li><InlineMath math="p = q" />（次数が同じ）のとき、最高次の係数の比 <InlineMath math="a/b" /> に収束する。</li>
                    <li><InlineMath math="p < q" />（分母の方が次数が高い）のとき、<InlineMath math="0" /> に収束する。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    分母・分子を <InlineMath math="n^q" /> で割る。分母 <InlineMath math="Q(n)/n^q" /> は、<InlineMath math="b" /> に <InlineMath math="1/n, 1/n^2, \ldots, 1/n^q" /> の定数倍を加えた形になるので、Theorem 1.1-1 と Proposition 1.1-1 により <InlineMath math="b" /> に収束する。
                </p>
                <p>
                    分子 <InlineMath math="P(n)/n^q" /> の各項は <InlineMath math="n^{j - q}" />（<InlineMath math="j \leq p" />）の定数倍である。
                    <InlineMath math="p < q" /> なら指数はすべて負なので、分子は <InlineMath math="0" /> に収束し、商も <InlineMath math="0/b = 0" /> に収束する。
                    <InlineMath math="p = q" /> なら分子は <InlineMath math="a" /> に収束し、商は <InlineMath math="a/b" /> に収束する。
                </p>
                <p>
                    <InlineMath math="p > q" /> なら、分子は <InlineMath math="n^{p-q}\,(a + r_n)" />（<InlineMath math="r_n \to 0" />）と書ける。
                    <InlineMath math="n^{p-q} \to +\infty" /> で、括弧の中は <InlineMath math="a" /> に近づき、分母は <InlineMath math="b" /> に近づくので、商の絶対値は限りなく大きくなり、符号は十分先で <InlineMath math="a/b" /> の符号と一致する。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">実際の計算では、系を覚えるよりも、証明と同じく最高次で割る操作を毎回行うのが確実です。3つの場合を例で確かめます。</p>

            <ContentBox type="example" title="Example 1.1-3">
                <div className="space-y-6">
                    <div>
                        <p><strong>(1)</strong> <InlineMath math="\displaystyle\lim_{n\to\infty}\dfrac{3n^2-2n+1}{2n^2+5}" /></p>
                        <p className="mt-2">
                            <strong>解．</strong> 分母・分子の最高次は <InlineMath math="n^2" /> なので、これで割る。
                        </p>
                        <BlockMath math="\lim_{n\to\infty}\frac{3 - 2/n + 1/n^2}{2 + 5/n^2} = \frac{3-0+0}{2+0} = \frac{3}{2}" />
                        <p className="text-sm text-slate-500">
                            <InlineMath math="1/n, 1/n^2 \to 0" /> となるので、最高次の係数の比 <InlineMath math="3/2" /> だけが残る。
                        </p>
                    </div>
                    <div>
                        <p><strong>(2)</strong> <InlineMath math="\displaystyle\lim_{n\to\infty}\dfrac{n^3+1}{2n^2-3}" /></p>
                        <p className="mt-2">
                            <strong>解．</strong> 分母の最高次 <InlineMath math="n^2" /> で割る。
                        </p>
                        <BlockMath math="\lim_{n\to\infty}\frac{n + 1/n^2}{2 - 3/n^2} = +\infty" />
                        <p className="text-sm text-slate-500">
                            分母は <InlineMath math="2" /> に近づくが、分子に <InlineMath math="n" /> が残るため正の無限大に発散する。
                        </p>
                    </div>
                    <div>
                        <p><strong>(3)</strong> <InlineMath math="\displaystyle\lim_{n\to\infty}\dfrac{4n-1}{3n^2+2}" /></p>
                        <p className="mt-2">
                            <strong>解．</strong> 分母の最高次 <InlineMath math="n^2" /> で割る。
                        </p>
                        <BlockMath math="\lim_{n\to\infty}\frac{4/n - 1/n^2}{3 + 2/n^2} = \frac{0-0}{3+0} = 0" />
                        <p className="text-sm text-slate-500">
                            分子が <InlineMath math="0" /> に近づき、分母は <InlineMath math="3" /> に近づくので、全体は <InlineMath math="0" /> に収束する。
                        </p>
                    </div>
                </div>
            </ContentBox>


            {/* 6. 発散 */}
            <p className="leading-relaxed">Example 1.1-3 の (2) のように、数列が一定の値に近づかない場合もあります。このような場合に名前を付けておきます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">発散</h2>
            <p>
                数列が一定の値に落ち着かない場合を「発散」と呼びます。単に値が大きくなるだけでなく、振動する場合も含みます。
            </p>

            <ContentBox type="definition" title="Definition 1.1-3 （発散）">
                <p>
                    収束しない数列は<strong>発散する</strong>（diverge）という。発散は次の3つに分けられる。
                </p>
                <ul className="list-disc pl-6 space-y-1 mt-2">
                    <li><strong>正の無限大に発散する</strong>：<InlineMath math="a_n" /> が限りなく大きくなる。<InlineMath math="\displaystyle \lim_{n\to\infty} a_n = +\infty" /> と書く。</li>
                    <li><strong>負の無限大に発散する</strong>：<InlineMath math="a_n" /> が負で絶対値が限りなく大きくなる。<InlineMath math="\displaystyle \lim_{n\to\infty} a_n = -\infty" /> と書く。</li>
                    <li><strong>振動する</strong>：上の2つのどちらでもない発散（例：<InlineMath math="1, -1, 1, -1, \ldots" />）。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4">
                <p>
                    <InlineMath math="2^n" /> は正の無限大に発散し、<InlineMath math="(-1)^n" /> と <InlineMath math="(-2)^n" /> は振動する。
                </p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    <InlineMath math="(-2)^n" /> は <InlineMath math="-2, 4, -8, 16, \ldots" /> と絶対値は大きくなるが、正と負を交互にとるため、正の無限大にも負の無限大にも発散せず、振動に分類される。
                </p>
            </ContentBox>


            {/* 7. 等比数列の極限 */}
            <p className="leading-relaxed">例に現れた <InlineMath math="2^n" /> や <InlineMath math="(-2)^n" /> は、どれも同じ数を繰り返し掛けてできる数列です。このような数列の極限をまとめて調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">等比数列の極限</h2>
            <p>
                <InlineMath math="r^n" /> の形の数列（等比数列）は頻出です。公比 <InlineMath math="r" /> の大きさによって挙動が劇的に変わります。
            </p>

            <ContentBox type="theorem" title="Theorem 1.1-2 （等比数列の極限）">
                <p>等比数列 <InlineMath math="\{r^n\}" /> の極限は、公比 <InlineMath math="r" /> の値により次のように分類される。</p>
                <BlockMath math="
                    \lim_{n\to\infty} r^n =
                    \begin{cases}
                    +\infty & (r > 1) \\
                    1 & (r = 1) \\
                    0 & (|r| < 1)
                    \end{cases}
                " />
                <p><InlineMath math="r \leq -1" /> のときは振動する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <b><InlineMath math="r > 1" /> のとき.</b> <InlineMath math="r = 1+h" />（<InlineMath math="h>0" />）とおくと、二項定理より
                </p>
                <BlockMath math="r^n = (1+h)^n \geq 1 + nh" />
                <p>
                    である（展開の残りの項はすべて正）。右辺は <InlineMath math="n" /> とともにいくらでも大きくなるので、それ以上の <InlineMath math="r^n" /> も正の無限大に発散する。
                </p>
                <p>
                    <b><InlineMath math="r = 1" /> のとき.</b> すべての項が <InlineMath math="1" /> なので、<InlineMath math="1" /> に収束する。
                </p>
                <p>
                    <b><InlineMath math="|r| < 1" /> のとき.</b> <InlineMath math="r = 0" /> なら明らかなので、<InlineMath math="0 < |r| < 1" /> とする。
                    <InlineMath math="1/|r| = 1 + h" />（<InlineMath math="h > 0" />）とおくと、上と同じ不等式から
                </p>
                <BlockMath math="0 \leq |r^n| = \frac{1}{(1+h)^n} \leq \frac{1}{1 + nh}" />
                <p>
                    である。右辺は <InlineMath math="0" /> に近づくので、<InlineMath math="r^n" /> と <InlineMath math="0" /> の差 <InlineMath math="|r^n|" /> も <InlineMath math="0" /> に近づく。よって <InlineMath math="r^n \to 0" /> である。
                </p>
                <p>
                    <b><InlineMath math="r \leq -1" /> のとき.</b> <InlineMath math="r^n" /> は正と負を交互にとり、<InlineMath math="|r^n| = |r|^n \geq 1" /> である。
                    隣り合う2項の差は <InlineMath math="2" /> 以上あるので、ある1つの値に近づくことはない。
                    また、符号が交互に変わるので、正の無限大にも負の無限大にも発散しない。よって振動する。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理と四則演算の規則を組み合わせると、いくつかの等比数列を含む式の極限も求められます。</p>

            <ContentBox type="example" title="Example 1.1-5">
                <div className="space-y-4">
                    <div>
                        <p><strong>(1)</strong> <InlineMath math="\displaystyle \lim_{n\to\infty}(2/3)^n" /></p>
                        <p className="mt-1">
                            <InlineMath math="|2/3| < 1" /> なので <InlineMath math="0" /> に収束する。
                        </p>
                    </div>
                    <div>
                        <p><strong>(2)</strong> <InlineMath math="\displaystyle\lim_{n\to\infty}\frac{3^n}{3^n+2^n}" /></p>
                        <p className="mt-2">
                            <strong>解．</strong> 公比の絶対値が一番大きい <InlineMath math="3^n" /> で分母・分子を割る。
                        </p>
                        <BlockMath math="\frac{3^n}{3^n+2^n} = \frac{1}{1 + (2/3)^n} \to \frac{1}{1+0} = 1" />
                        <p className="text-sm text-slate-500">
                            ここで <InlineMath math="(2/3)^n \to 0" /> と Proposition 1.1-1 を用いた。
                        </p>
                    </div>
                </div>
            </ContentBox>


            {/* 8. はさみうちの原理 */}
            <p className="leading-relaxed">ここまでの方法は、式を変形して基本的な極限に帰着させるものでした。式変形だけでは扱えない数列には、別の考え方が必要です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">はさみうちの原理</h2>
            <p>
                直接計算するのが難しい数列でも、大小関係を利用して極限を求められる強力な方法です。
            </p>

            <ContentBox type="theorem" title="Theorem 1.1-3 （はさみうちの原理）">
                <p>
                    3つの数列 <InlineMath math="\{a_n\}, \{b_n\}, \{c_n\}" /> が、すべての <InlineMath math="n" /> で <InlineMath math="a_n \leq b_n \leq c_n" /> を満たし、
                    <InlineMath math="\displaystyle \lim_{n\to\infty} a_n = \lim_{n\to\infty} c_n = \alpha" /> であるとする。このとき次が成り立つ。
                </p>
                <BlockMath math="\lim_{n\to\infty} b_n = \alpha" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    小さい正の数 <InlineMath math="\varepsilon" /> を1つ決める。<InlineMath math="a_n \to \alpha" />、<InlineMath math="c_n \to \alpha" /> なので、十分大きな <InlineMath math="n" /> では
                    <InlineMath math="\alpha - \varepsilon < a_n" /> かつ <InlineMath math="c_n < \alpha + \varepsilon" /> が両方成り立つ。このような <InlineMath math="n" /> では
                </p>
                <BlockMath math="\alpha - \varepsilon < a_n \leq b_n \leq c_n < \alpha + \varepsilon" />
                <p>
                    なので、<InlineMath math="|b_n - \alpha| < \varepsilon" /> である。<InlineMath math="\varepsilon" /> はいくらでも小さくとれるので、<InlineMath math="b_n \to \alpha" /> である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の不等式の様子を、図で確かめておきます。</p>

            <Figure label="Figure 1.1-2" caption={<>はさみうちの原理。上（青）と下（赤）の数列が同じ値 <InlineMath math="\alpha" /> に近づけば、間（緑）の数列も <InlineMath math="\alpha" /> に近づく。</>}>
                <Fig1_1_2 />
            </Figure>

            <p className="leading-relaxed">はさみうちの原理を、具体的な数列に使ってみます。</p>

            <ContentBox type="example" title="Example 1.1-6">
                <div className="space-y-4">
                    <div>
                        <p><strong>(1)</strong> <InlineMath math="\displaystyle\lim_{n\to\infty}\frac{\sin n}{n}" /></p>
                        <p className="mt-2">
                            <strong>解．</strong> <InlineMath math="\sin n" /> の値は複雑だが、範囲は <InlineMath math="-1 \leq \sin n \leq 1" /> である。よって
                        </p>
                        <BlockMath math="-\frac{1}{n} \leq \frac{\sin n}{n} \leq \frac{1}{n}" />
                        <p>
                            両端の <InlineMath math="\pm 1/n" /> は <InlineMath math="0" /> に収束するので、はさみうちの原理により、真ん中も <InlineMath math="0" /> に収束する。
                        </p>
                    </div>
                    <div>
                        <p><strong>(2)</strong> <InlineMath math="\displaystyle\lim_{n\to\infty}\frac{n!}{n^n}" /></p>
                        <p className="mt-2">
                            <strong>解．</strong> 分子より分母の増え方の方が速いので <InlineMath math="0" /> になりそうである。これを不等式で示す。
                        </p>
                        <BlockMath math="0 < \frac{n!}{n^n} = \frac{1}{n}\cdot\underbrace{\frac{2}{n}\cdots\frac{n}{n}}_{1\text{以下}} \leq \frac{1}{n}" />
                        <p>
                            <InlineMath math="1/n \to 0" /> なので、はさみうちの原理により <InlineMath math="0" /> に収束する。
                        </p>
                    </div>
                </div>
            </ContentBox>

            <hr className="my-12 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">この節の内容を整理しておきます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>数列の極限は、<InlineMath math="n" /> を大きくしたときに <InlineMath math="a_n" /> が限りなく近づく値 <InlineMath math="\alpha" /> である。</li>
                    <li>基本公式は <InlineMath math="1/n \to 0" /> である。これが計算の基本パーツになる。</li>
                    <li>収束する数列どうしの四則演算は極限操作と交換できる（不定形に注意）。</li>
                    <li>等比数列 <InlineMath math="r^n" /> の極限は公比 <InlineMath math="r" /> で決まる。</li>
                    <li>有理式は最高次で割り、直接求めにくいときははさみうち（Theorem 1.1-3）を用いる。関数版と <InlineMath math="e" />、<InlineMath math="\sin x/x" /> は §1.2 で扱う。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
