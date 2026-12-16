import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Section2_3_3_5() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                「無限個の数を足し合わせる」という操作は、代数的な有限回の足し算の延長ではなく、部分和の数列が「収束するかどうか」という極限の問題に帰着します。本節では級数の収束の定義から出発し、絶対収束の重要性、様々な判定法、そして驚くべき再配列定理までを解説します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">無限級数の定義</h2>

            <p>
                無限に続く足し算は、「途中で切って計算した途中経過（部分和）」がつくる数列の極限として厳密に定義されます。
            </p>

            <ContentBox type="definition" title="Definition 3.5-1 (無限級数・部分和・収束・発散)">
                <p>
                    実数列 <InlineMath math="\{a_n\}_{n=1}^\infty" /> に対し、形式的な和
                </p>
                <BlockMath math="\sum_{n=1}^\infty a_n = a_1 + a_2 + a_3 + \dots" />
                <p className="mt-2">
                    を<strong>無限級数（infinite series）</strong>と呼ぶ。
                    また、第 <InlineMath math="N" /> 項までの有限の和を下のように定義し、これを級数の<strong>第 <InlineMath math="N" /> 部分和（partial sum）</strong>と呼ぶ。
                </p>
                <BlockMath math="S_N = \sum_{n=1}^N a_n = a_1 + a_2 + \dots + a_N" />
                <p className="mt-2">
                    この部分和からなる新しい数列 <InlineMath math="\{S_N\}_{N=1}^\infty" /> が極限 <InlineMath math="S" /> に収束するとき（すなわち <InlineMath math="\displaystyle \lim_{N\to\infty} S_N = S" /> のとき）、元の<strong>無限級数は和 <InlineMath math="S" /> に収束する（converge）</strong>といい、<InlineMath math="\displaystyle S = \sum_{n=1}^\infty a_n" /> と書く。<br />
                    極限値が存在しない場合は、無限級数は<strong>発散する（diverge）</strong>と言う。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (等比級数)">
                <p><InlineMath math="\displaystyle \sum_{k=0}^\infty r^k" /> の部分和は</p>
                <BlockMath math="S_n = \sum_{k=0}^n r^k = \dfrac{1 - r^{n+1}}{1 - r}" />
                <p className="mt-2">（<InlineMath math="r \neq 1" />）である。<InlineMath math="|r| < 1" /> のとき <InlineMath math="r^{n+1} \to 0" />（Example 3.1-6）であるから <InlineMath math="S_n \to \dfrac{1}{1 - r}" /> となる。<InlineMath math="|r| \ge 1" /> のときは項 <InlineMath math="r^k" /> が <InlineMath math="0" /> に収束しないので、級数は発散する（Proposition 3.5-1）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-2 (テレスコープ和と調和級数)">
                <p><InlineMath math="\dfrac{1}{k(k+1)} = \dfrac{1}{k} - \dfrac{1}{k+1}" /> であるから、</p>
                <BlockMath math="S_n = \sum_{k=1}^n \dfrac{1}{k(k+1)} = 1 - \dfrac{1}{n+1} \to 1" />
                <p className="mt-2">となり、<InlineMath math="\displaystyle \sum_{k=1}^\infty \dfrac{1}{k(k+1)} = 1" /> である。一方、調和級数 <InlineMath math="\sum 1/k" /> の部分和はコーシー列でない（Example 3.3-1）ので、発散する。</p>
            </ContentBox>

            <p>
                級数の収束を調べる基本的な道具として、一般項の挙動とコーシーの判定条件を整理します。
            </p>

            <ContentBox type="proposition" title="Proposition 3.5-1 (級数の収束の必要条件とコーシーの判定条件)">
                <p>(1) 級数 <InlineMath math="\sum a_k" /> が収束するならば <InlineMath math="a_k \to 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\sum a_k" /> が収束することは、任意の <InlineMath math="\varepsilon > 0" /> に対しある <InlineMath math="N" /> が存在して、<InlineMath math="m > n \ge N" /> ならば <InlineMath math="\displaystyle \left|\sum_{k=n+1}^m a_k\right| < \varepsilon" /> となることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle S_n = \sum_{k=1}^n a_k" /> とおく。</p>
                <p className="mt-2">(2) は、<InlineMath math="\displaystyle S_m - S_n = \sum_{k=n+1}^m a_k" /> であるから、<InlineMath math="\{S_n\}" /> がコーシー列であることの言い換えであり、Theorem 2.3-4（コーシーの収束判定法）から従う。</p>
                <p className="mt-2">(1) は、<InlineMath math="S_n \to S" /> のとき <InlineMath math="a_n = S_n - S_{n-1} \to S - S = 0" /> から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">絶対収束と条件収束</h2>

            <p>
                級数の中にプラスとマイナスが混在している場合、プラス同士の和とマイナス同士の和がそれぞれ無限に発散しながらギリギリ相殺して収束しているのか、それとも全体として安全に収束しているのかを区別することが極めて重要です。
            </p>

            <ContentBox type="definition" title="Definition 3.5-2 (絶対収束・条件収束)">
                <p>
                    無限級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty a_n" /> において、各項の絶対値をとって作った正項級数
                    <BlockMath math="\sum_{n=1}^\infty |a_n| = |a_1| + |a_2| + |a_3| + \dots" />
                    が収束するとき、元の級数 <InlineMath math="\displaystyle \sum_{n=1}^\infty a_n" /> は<strong>絶対収束（absolutely convergent）</strong>するという。
                </p>
                <p className="mt-2">
                    一方、元の級数は収束するが、絶対値をとった級数が発散する場合、元の級数を<strong>条件収束（conditionally convergent）</strong>するという。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-3 (絶対収束と条件収束の例)">
                <p><InlineMath math="\sum (-1)^k/k^2" /> は、<InlineMath math="\sum 1/k^2" /> が収束する（Example 3.3-2）ので絶対収束する。<InlineMath math="\sum (-1)^{k-1}/k" /> は、次の Theorem 3.5-4（ライプニッツの定理）により収束するが、<InlineMath math="\sum 1/k" /> は発散するので条件収束である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に、「絶対収束ならば収束する」についての定理を述べます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (絶対収束ならば収束する)">
                <p>
                    無限級数が絶対収束するならば、元の無限級数も必ず収束する。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="\displaystyle S_N = \sum_{n=1}^N a_n" />、<InlineMath math="\displaystyle T_N = \sum_{n=1}^N |a_n|" /> とおく。<br />
                    仮定より数列 <InlineMath math="\{T_N\}" /> は収束するため、コーシー列（Proposition 3.3-1）である。すなわち、任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="K" /> が存在し、<InlineMath math="m > n \ge K" /> ならば
                </p>
                <BlockMath math="|T_m - T_n| = \left| \sum_{k=n+1}^m |a_k| \right| = \sum_{k=n+1}^m |a_k| < \varepsilon" />
                <p className="mt-2">
                    次に、元の数列 <InlineMath math="\{S_N\}" /> がコーシー列であるかの評価を行う。
                    <BlockMath math="|S_m - S_n| = \left| \sum_{k=n+1}^m a_k \right|" />
                </p>
                <p className="mt-2 text-slate-700 dark:text-slate-300 font-bold">[三角不等式の適用]</p>
                <p className="mt-2">
                    一般の三角不等式の拡張より、和の絶対値は絶対値の和以下である。
                    <BlockMath math="\left| \sum_{k=n+1}^m a_k \right| \le \sum_{k=n+1}^m |a_k|" />
                </p>
                <p className="mt-2">
                    ここで、右辺はまさに <InlineMath math="|T_m - T_n|" /> であり、<InlineMath math="\varepsilon" /> 未満であった。したがって
                    <BlockMath math="|S_m - S_n| \le \sum_{k=n+1}^m |a_k| < \varepsilon" />
                </p>
                <p className="mt-2">
                    この結果は、元の部分和数列 <InlineMath math="\{S_N\}" /> もコーシー列であることを示している。実数の完備性（Theorem 3.3-1）によりコーシー列は必ず収束するため、元の級数は収束する。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束判定法（比較・比・根・交代級数）</h2>

            <p>
                各項が正である「正項級数（<InlineMath math="a_n \ge 0" />）」の場合、部分和は単調増加になるため「上に有界であるかどうか」だけで収束が判定できます（単調収束定理）。この性質を用いた強力な判定法をいくつか紹介します。
            </p>

            <ContentBox type="theorem" title="Theorem 3.5-2 (比較・比・根判定法)">
                <p className="mt-2 text-slate-700 dark:text-slate-300 font-bold">[1. 比較判定法（Comparison Test）]</p>
                <p>
                    2つの正項級数 <InlineMath math="\sum a_n" /> と <InlineMath math="\sum b_n" /> について、ある番号以降で <InlineMath math="0 \le a_n \le c \cdot b_n" /> (<InlineMath math="c > 0" />) が成り立つとする。
                    このとき：<br />
                    「<InlineMath math="\sum b_n" /> が収束するなら <InlineMath math="\sum a_n" /> も収束する」<br />
                    「<InlineMath math="\sum a_n" /> が発散するなら <InlineMath math="\sum b_n" /> も発散する」
                </p>
                <p className="mt-4 text-slate-700 dark:text-slate-300 font-bold">[2. ダランベールの比判定法（Ratio Test）]</p>
                <p>
                    正項級数 <InlineMath math="\sum a_n" /> において、比の極限 <InlineMath math="\displaystyle \lim_{n\to\infty} \frac{a_{n+1}}{a_n} = L" /> が存在するとき：<br />
                    <InlineMath math="L < 1 \implies" /> 収束する<br />
                    <InlineMath math="L > 1 \implies" /> 発散する（<InlineMath math="L = 1" /> のときは判定保留）
                </p>
                <p className="mt-4 text-slate-700 dark:text-slate-300 font-bold">[3. コーシーの根判定法（Root Test）]</p>
                <p>
                    正項級数 <InlineMath math="\sum a_n" /> において、極限 <InlineMath math="\displaystyle \limsup_{n\to\infty} \sqrt[n]{a_n} = R" /> または <InlineMath math="\displaystyle \lim_{n\to\infty} \sqrt[n]{a_n} = R" /> について：<br />
                    <InlineMath math="R < 1 \implies" /> 収束する<br />
                    <InlineMath math="R > 1 \implies" /> 発散する（<InlineMath math="R = 1" /> のときは判定保留）
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p className="mt-2 text-slate-700 dark:text-slate-300 font-bold">[比較判定法の証明]</p>
                <p className="mt-2">
                    <InlineMath math="S_N = \sum a_n, T_N = \sum b_n" /> とする。<InlineMath math="\sum b_n" /> が収束するならその部分和は極限 <InlineMath math="T" /> を持ち、単調増加なので <InlineMath math="T_N \le T" />。<br />
                    <InlineMath math="S_N \le c \cdot T_N \le c \cdot T" /> となり数列 <InlineMath math="S_N" /> は上に有界。単調収束定理により <InlineMath math="S_N" /> は収束する。
                </p>
                <p className="mt-4 text-slate-700 dark:text-slate-300 font-bold">[比判定法の証明]</p>
                <p className="mt-2">
                    <InlineMath math="L < 1" /> のとき、<InlineMath math="L < r < 1" /> となる実数 <InlineMath math="r" /> を選ぶ。極限の定義から、ある <InlineMath math="N" /> 以降では比が <InlineMath math="\frac{a_{n+1}}{a_n} \le r" /> 。すなわち <InlineMath math="a_{n+1} \le r a_n" />。<br />
                    これを連鎖させると、<InlineMath math="N" /> 以降の項は等比数列 <InlineMath math="a_N \cdot r^{n-N}" /> に抑え込まれる。等比級数 <InlineMath math="\sum r^n" /> は <InlineMath math="|r| < 1" /> で収束するため、比較判定法により <InlineMath math="\sum a_n" /> も収束する。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 3.5-2 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 3.5-4 (判定法の適用)">
                <p><InlineMath math="\sum n/2^n" /> については、<InlineMath math="a_n = n/2^n" /> とすると</p>
                <BlockMath math="\dfrac{a_{n+1}}{a_n} = \dfrac{n+1}{2n} \to \dfrac{1}{2} < 1" />
                <p className="mt-2">であるから、比判定法により収束する。<InlineMath math="\sum \left(\dfrac{n}{n+1}\right)^{n^2}" /> については、</p>
                <BlockMath math="\sqrt[n]{a_n} = \left(\dfrac{n}{n+1}\right)^n = \left(1 + \dfrac{1}{n}\right)^{-n} \to e^{-1} < 1" />
                <p className="mt-2">（Example 2.3-2）であるから、根判定法により収束する。</p>
            </ContentBox>

            <p>
                比較判定法の応用として、項が単調減少な級数について、項を飛ばして和をとっても収束・発散が変わらないことを示します。
            </p>

            <ContentBox type="theorem" title="Theorem 3.5-3 (コーシーの凝集判定法（Cauchy condensation test）)">
                <p><InlineMath math="a_n \ge 0" /> が単調減少であるとき、<InlineMath math="\displaystyle \sum_{n=1}^\infty a_n" /> が収束することと <InlineMath math="\displaystyle \sum_{k=0}^\infty 2^k a_{2^k}" /> が収束することは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>部分和 <InlineMath math="\displaystyle S_n = \sum_{j=1}^n a_j" /> と <InlineMath math="\displaystyle T_m = \sum_{k=0}^m 2^k a_{2^k}" /> を考える。<InlineMath math="a_n" /> が単調減少であるから、<InlineMath math="2^k \le n < 2^{k+1}" /> の <InlineMath math="2^k" /> 個の項は <InlineMath math="a_{2^k}" /> 以下であり、</p>
                <BlockMath math="S_{2^{m+1}-1} = \sum_{k=0}^m \sum_{n=2^k}^{2^{k+1}-1} a_n \le \sum_{k=0}^m 2^k a_{2^k} = T_m" />
                <p className="mt-2">が成り立つ。また、<InlineMath math="2^{k-1} < n \le 2^k" /> の <InlineMath math="2^{k-1}" /> 個の項は <InlineMath math="a_{2^k}" /> 以上であるから、</p>
                <BlockMath math="S_{2^m} \ge a_1 + \sum_{k=1}^m 2^{k-1}a_{2^k} \ge \dfrac{1}{2}T_m" />
                <p className="mt-2">となる。項が非負なので部分和は単調増加であり、<InlineMath math="\{S_n\}" /> が有界であることと <InlineMath math="\{T_m\}" /> が有界であることが同値になる。よって単調収束定理により、2つの級数の収束は同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 3.5-3 が実際にどう働くかを、次の例で確認します。
            </p>

            <ContentBox type="example" title={<span>Example 3.5-5 (<InlineMath math="p" /> 級数)</span>}>
                <p><InlineMath math="a_n = 1/n^p" /> (<InlineMath math="p > 0" />) は単調減少であり、<InlineMath math="2^k a_{2^k} = 2^{k(1-p)} = (2^{1-p})^k" /> は公比 <InlineMath math="2^{1-p}" /> の等比級数の項である。公比が <InlineMath math="1" /> 未満となるのは <InlineMath math="p > 1" /> のときに限るので、<InlineMath math="\sum 1/n^p" /> は <InlineMath math="p > 1" /> で収束し、<InlineMath math="0 < p \le 1" /> で発散する。<InlineMath math="p \le 0" /> のときは <InlineMath math="a_n \not\to 0" /> なので発散する。</p>
            </ContentBox>

            <p>
                プラスマイナスが交互に現れる「交代級数」に対しても、有用な判定法があります。
            </p>

            <ContentBox type="theorem" title="Theorem 3.5-4 (ライプニッツの定理：交代級数の収束判定)">
                <p>
                    符号が交互に入れ替わる級数（交代級数）
                    <BlockMath math="\begin{aligned} \sum_{n=1}^\infty (-1)^{n-1} a_n &= a_1 - a_2 + a_3 - a_4 + \dots \\ &\quad (a_n > 0) \end{aligned}" />
                    について、数列 <InlineMath math="a_n" /> が<strong>単調減少（<InlineMath math="a_{n+1} \le a_n" />）</strong>かつ<strong><InlineMath math="\displaystyle \lim_{n\to\infty} a_n = 0" /></strong>を満たすならば、この級数は収束する。
                </p>
                <p className="mt-2">（例：調和級数 <InlineMath math="\sum \frac{1}{n}" /> は発散するが、交代調和級数</p>
                <BlockMath math="\sum \frac{(-1)^{n-1}}{n} = 1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} \dots" />
                <p className="mt-2">はライプニッツの条件を満たすため収束する。なおこれは「条件収束」の一例である。）</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    偶数番目の部分和 <InlineMath math="S_{2m}" /> と奇数番目の部分和 <InlineMath math="S_{2m-1}" /> に分けて考える。
                </p>
                <BlockMath math="S_{2m} = (a_1 - a_2) + (a_3 - a_4) + \dots + (a_{2m-1} - a_{2m})" />
                <p className="mt-2">仮定より <InlineMath math="a_k - a_{k+1} \ge 0" /> であるため、偶数部分和の列は<strong>単調増加</strong>である。</p>
                <p className="mt-2">
                    一方、偶数部分和を別の括りでまとめる。
                    <BlockMath math="\begin{aligned} S_{2m} &= a_1 - (a_2 - a_3) - (a_4 - a_5) - \\ 
                    &\quad \dots - (a_{2m-2} - a_{2m-1}) - a_{2m} \end{aligned}" />
                    括弧の中身はすべて正であるから、全体として <InlineMath math="S_{2m} < a_1" />。上に有界な単調増加列であるため、単調収束定理より極限 <InlineMath math="S" /> を持つ（<InlineMath math="\displaystyle \lim_{m\to\infty} S_{2m} = S" />）。
                </p>
                <p className="mt-2">
                    奇数部分和について調べる。<InlineMath math="S_{2m+1} = S_{2m} + a_{2m+1}" /> である。<br />
                    <InlineMath math="m \to \infty" /> とすると、<InlineMath math="S_{2m} \to S" /> であり、仮定から <InlineMath math="a_{2m+1} \to 0" /> なので、<InlineMath math="\displaystyle \lim_{m\to\infty} S_{2m+1} = S + 0 = S" />。<br />
                    偶数も奇数も同じ値 <InlineMath math="S" /> に収束するため、数列全体 <InlineMath math="S_n" /> は <InlineMath math="S" /> に収束する。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 3.5-4 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.5-6 (交代調和級数)">
                <p><InlineMath math="\sum (-1)^{n-1}/n" /> について、<InlineMath math="b_n = 1/n" /> は単調減少で <InlineMath math="0" /> に収束するから、Theorem 3.5-4 により収束する。部分和 <InlineMath math="S_{2n}" /> は単調増加で <InlineMath math="S_2 = 1/2" />、<InlineMath math="S_{2n+1}" /> は単調減少で <InlineMath math="S_1 = 1" /> であり、極限 <InlineMath math="S" /> は <InlineMath math="S_2 \le S \le S_1" />、すなわち <InlineMath math="[1/2, 1]" /> の中にある。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマンの再配列定理</h2>

            <p>
                絶対収束と条件収束の区別がいかに重要かを示す、解析学で最も美しく奇妙な定理の一つを紹介します。「有限個の和は順序を変えても不変（交換法則）」という常識は、条件収束する無限級数では全く通用しません。
            </p>


            <p>
                絶対収束する級数については、項の順序を入れ替えても和が変わらないことを確認します。次の定理との対比が重要です。
            </p>

            <ContentBox type="proposition" title="Proposition 3.5-2 (絶対収束級数の再配列)">
                <p><InlineMath math="\sum a_k" /> が絶対収束するとき、自然数の全単射 <InlineMath math="\sigma" /> による再配列 <InlineMath math="\sum a_{\sigma(j)}" /> も収束し、和は <InlineMath math="\sum a_k" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S = \sum a_k" /> とし、<InlineMath math="\varepsilon > 0" /> とする。<InlineMath math="\displaystyle \sum_{k > N}|a_k| < \varepsilon" /> となる <InlineMath math="N" /> をとり、<InlineMath math="M" /> を</p>
                <BlockMath math="\{\sigma(1), \dots, \sigma(M)\} \supseteq \{1, \dots, N\}" />
                <p className="mt-2">となるようにとる。<InlineMath math="n \ge M" /> のとき、再配列の部分和 <InlineMath math="\displaystyle T_n = \sum_{j=1}^n a_{\sigma(j)}" /> と <InlineMath math="\displaystyle S_n = \sum_{k=1}^n a_k" /> はどちらも <InlineMath math="a_1, \dots, a_N" /> を含むので、その差には <InlineMath math="k > N" /> の項しか残らず、<InlineMath math="\displaystyle |T_n - S_n| \le 2\sum_{k > N}|a_k| < 2\varepsilon" /> となる。<InlineMath math="S_n \to S" /> であるから <InlineMath math="T_n \to S" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                これに対して、条件収束する級数では、足す順序によって和が変わってしまいます。
            </p>
            <ContentBox type="theorem" title="Theorem 3.5-5 (リーマンの再配列定理)">
                <p>
                    <InlineMath math="\sum a_n" /> が<strong>条件収束</strong>する級数であるとする。<br />
                    このとき、任意の実数 <InlineMath math="M" />（または <InlineMath math="\pm\infty" />）に対して、元の級数の「足す順番」を適当に入れ替える（項の再配列を行う）ことで、その入れ替えた級数を<strong>ぴったり <InlineMath math="M" /> に収束させる（または発散させる）ことができる</strong>。
                </p>
                <p className="mt-2">
                    （逆に、<strong>絶対収束</strong>する級数は、どのように足す順番を変えようと、元の収束先に正確に一致することが保障されている。）
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p className="mt-2 text-slate-700 dark:text-slate-300 font-bold">[Step 1: プラスの項とマイナスの項の分離]</p>
                <p className="mt-2">
                    元の数列 <InlineMath math="\{a_n\}" /> から、正の項だけを集めた数列 <InlineMath math="\{p_n\}" />（<InlineMath math="a_n \ge 0" />）と、負の項の絶対値だけを集めた数列 <InlineMath math="\{q_n\}" />（<InlineMath math="a_n < 0" /> のときの <InlineMath math="-a_n" />）に分ける。
                </p>
                <p className="mt-2">
                    級数が「条件収束し、絶対収束しない」という仮定から、実は <InlineMath math="\sum p_n" /> も <InlineMath math="\sum q_n" /> も単独ではともに <InlineMath math="+\infty" /> に発散しなければならない。
                    （もし両方収束するなら絶対和 <InlineMath math="\sum (p_n + q_n)" /> が収束して絶対収束になってしまう。片方だけ発散なら元の級数 <InlineMath math="\sum (p_n - q_n)" /> も発散してしまうため。）
                    また、元の級数が収束することから、一般項は <InlineMath math="\lim a_n = 0" /> であり、当然 <InlineMath math="p_n \to 0" /> かつ <InlineMath math="q_n \to 0" /> である。
                </p>
                <p className="mt-4 text-slate-700 dark:text-slate-300 font-bold">[Step 2: 目標値 M へのコントロール]</p>
                <p className="mt-2">
                    目標値 <InlineMath math="M" /> に対して、以下のような「再配列」アルゴリズムを実行する。
                </p>
                <ol className="list-decimal list-inside mt-2 space-y-2">
                    <li>まず、正の項 <InlineMath math="p_1, p_2, \dots" /> を順番に足し続ける。正の級数は <InlineMath math="\infty" /> に発散するので、いつかは和が目標値 <InlineMath math="M" /> をわずかに越える。越えた瞬間に足すのをやめる。</li>
                    <li>次に、そこから負の項 <InlineMath math="-q_1, -q_2, \dots" /> を順番に引き続ける。負の級数も単独で <InlineMath math="-\infty" /> に発散するため、いつかは和が目標値 <InlineMath math="M" /> をわずかに下回る。下回った瞬間に引くのをやめる。</li>
                    <li>余っている正の項をまた足し続け、<InlineMath math="M" /> を越えたらやめ、負の項を引いて <InlineMath math="M" /> を下回ったらやめる…という操作を繰り返す。</li>
                </ol>
                <p className="mt-2">
                    この振動幅（<InlineMath math="M" /> を越えた直後や下回った直後の誤差）の絶対値は、直近に足し引きした項の大きさ（<InlineMath math="p_k" /> または <InlineMath math="q_k" />）以内に収まる。
                    <InlineMath math="k \to \infty" /> で一般項は <InlineMath math="0" /> に収束する（<InlineMath math="p_k \to 0, q_k \to 0" />）ので、この振動幅も <InlineMath math="0" /> に収束する。
                </p>
                <p className="mt-2">
                    すなわち、この特定の順序で組み直された級数の部分和は、狙った値 <InlineMath math="M" /> へと正確に収束していく。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 3.5-5 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 3.5-7 (交代調和級数の再配列)">
                <p>交代調和級数</p>
                <BlockMath math="1 - \dfrac{1}{2} + \dfrac{1}{3} - \dfrac{1}{4} + \cdots = \ln 2" />
                <p className="mt-2">（Example 8.2-5）を、「正の項1つ、負の項2つ」の順序に並べ替える。</p>
                <BlockMath math="1 - \dfrac{1}{2} - \dfrac{1}{4} + \dfrac{1}{3} - \dfrac{1}{6} - \dfrac{1}{8} + \cdots" />
                <p className="mt-2">の3項ずつのまとまりは</p>
                <BlockMath math="\left(1 - \dfrac{1}{2}\right) - \dfrac{1}{4} = \dfrac{1}{2} - \dfrac{1}{4}" />
                <BlockMath math="\left(\dfrac{1}{3} - \dfrac{1}{6}\right) - \dfrac{1}{8} = \dfrac{1}{6} - \dfrac{1}{8}" />
                <p className="mt-2">のように、元の級数の項を <InlineMath math="1/2" /> 倍したものになる。よって再配列した級数の和は <InlineMath math="\dfrac{1}{2}\ln 2" /> であり、元の和 <InlineMath math="\ln 2" /> とは異なる。</p>
            </ContentBox>

            <p>
                再配列定理が示す性質の意味を補足しておきます。
            </p>

            <ContentBox type="remark" title="再配列と無限和の本質">
                <p>級数の和が項の順序に依存しうるという事実は、無限和が有限和の自然な拡張とは限らないことを示しています。絶対収束が本質的な条件であることは、ルベーグ積分 (測度論) において、積分が絶対可積分性を要求する理由につながります。</p>
            </ContentBox>



            <p className="leading-relaxed">
                ここまでで、この節では「無限級数の収束と絶対収束」について見てきました。最後に、要点をまとめておきます。次の §3.6 では「二重級数」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>無限級数の収束は「部分和の極限」として定義される。</li>
                    <li>各項の絶対値をとっても収束するとき<strong>絶対収束</strong>と呼び、絶対値をつけると発散するが元通りなら収束するとき<strong>条件収束</strong>と呼ぶ。</li>
                    <li>絶対収束するならば元の級数も必ず収束し、順序をどう入れ替えても値は変わらないという強固な性質を持つ。</li>
                    <li>条件収束する級数は、足す順番を変えるとどんな値にでも収束させられる（リーマンの再配列定理）という不安定さを持つため、取り扱いには注意が必要である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
