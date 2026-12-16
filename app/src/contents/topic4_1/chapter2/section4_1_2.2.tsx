import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExamplesOfBanachSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節で定義した完備性を、基本的な関数空間と数列空間で確かめます。完備性の証明には共通の型があります。コーシー列から各点（各成分）の極限を作り、それが空間に属することと、ノルムで収束することを示す、という3段階です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有界関数と連続関数の空間</h2>
            <p className="leading-relaxed">一様収束の理論がそのまま完備性の証明になります。定義域を一般の集合にしておくと、複数の例をまとめて扱えます。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (有界関数と有界連続関数の空間)">
                <p>集合 <InlineMath math="S" /> 上の有界な <InlineMath math="\mathbb{K}" /> 値関数全体を <InlineMath math="\ell^\infty(S)" />（<InlineMath math="B(S)" /> とも書く）とし、一様ノルム <InlineMath math="\displaystyle \|f\|_\infty = \sup_{s \in S} |f(s)|" /> を与える。位相空間 <InlineMath math="S" /> 上の有界連続関数全体を <InlineMath math="C_b(S)" /> と書く。<InlineMath math="S" /> がコンパクトのときは <InlineMath math="C_b(S)" /> を <InlineMath math="C(S)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (数列空間との関係)">
                <p><InlineMath math="S = \mathbb{N}" /> のとき <InlineMath math="\ell^\infty(S) = \ell^\infty" /> である。<InlineMath math="S = [a,b]" /> のとき <InlineMath math="C_b(S) = C[a,b]" /> である。<InlineMath math="S = \mathbb{R}" /> では、<InlineMath math="\sin t" /> や <InlineMath math="1/(1+t^2)" /> は <InlineMath math="C_b(\mathbb{R})" /> に属するが、<InlineMath math="t" /> は有界でないので属さない。</p>
            </ContentBox>
            <p className="leading-relaxed">次の定理は、一様ノルムの空間がいつでも完備であることを述べます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (一様ノルムの完備性)">
                <p><InlineMath math="\ell^\infty(S)" /> はバナッハ空間である。<InlineMath math="S" /> が位相空間ならば、<InlineMath math="C_b(S)" /> は <InlineMath math="\ell^\infty(S)" /> の閉部分空間であり、バナッハ空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(f_n)" /> を <InlineMath math="\ell^\infty(S)" /> のコーシー列とする。<InlineMath math="|f_m(s) - f_n(s)| \le \|f_m - f_n\|_\infty" /> なので、各 <InlineMath math="s" /> で <InlineMath math="(f_n(s))" /> は <InlineMath math="\mathbb{K}" /> のコーシー列であり、極限 <InlineMath math="f(s)" /> が存在する。<InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="m, n \ge N" /> で <InlineMath math="\|f_m - f_n\|_\infty \le \varepsilon" /> とする。<InlineMath math="m \to \infty" /> とすると、すべての <InlineMath math="s" /> で <InlineMath math="|f(s) - f_n(s)| \le \varepsilon" /> となる。よって <InlineMath math="f - f_n" /> は有界で <InlineMath math="f \in \ell^\infty(S)" /> であり、<InlineMath math="\|f - f_n\|_\infty \le \varepsilon" /> である。</p>
                <p>次に <InlineMath math="f_n \in C_b(S)" /> が <InlineMath math="\|f_n - f\|_\infty \to 0" /> を満たすとする。<InlineMath math="s_0 \in S" /> と <InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="\|f_n - f\|_\infty < \varepsilon/3" /> となる <InlineMath math="n" /> をとる。<InlineMath math="f_n" /> は連続なので、<InlineMath math="s_0" /> のある近傍で <InlineMath math="|f_n(s) - f_n(s_0)| < \varepsilon/3" /> である。この近傍で <InlineMath math="|f(s) - f(s_0)| < \varepsilon" /> となるので、<InlineMath math="f" /> は連続である。よって <InlineMath math="C_b(S)" /> は閉部分空間で、Proposition 2.1-1 (1) より完備である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="c_0" /> も同じ方法で扱えます。<InlineMath math="0" /> に収束する数列の一様極限は、また <InlineMath math="0" /> に収束します。したがって <InlineMath math="c_0" /> は <InlineMath math="\ell^\infty" /> の閉部分空間で、バナッハ空間です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">数列空間と可積分関数の空間</h2>
            <p className="leading-relaxed">次に、和や積分で定まるノルムの完備性を調べます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (数列空間の完備性)">
                <p><InlineMath math="1 \le p < \infty" /> に対して、<InlineMath math="\ell^p" /> はバナッハ空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(x^{(n)})" /> を <InlineMath math="\ell^p" /> のコーシー列とする。<InlineMath math="|x^{(m)}_k - x^{(n)}_k| \le \|x^{(m)} - x^{(n)}\|_p" /> なので、各成分は収束する。極限を <InlineMath math="x_k" /> とする。<InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="m, n \ge N" /> で <InlineMath math="\|x^{(m)} - x^{(n)}\|_p \le \varepsilon" /> とすると、任意の有限の <InlineMath math="K" /> で</p>
                <BlockMath math="\sum_{k=1}^K |x^{(m)}_k - x^{(n)}_k|^p \le \varepsilon^p" />
                <p>である。ここで <InlineMath math="m \to \infty" /> とし、次に <InlineMath math="K \to \infty" /> とすると <InlineMath math="\displaystyle \sum_k |x_k - x^{(n)}_k|^p \le \varepsilon^p" /> となる。よって <InlineMath math="x - x^{(n)} \in \ell^p" />、したがって <InlineMath math="x \in \ell^p" /> であり、<InlineMath math="\|x - x^{(n)}\|_p \le \varepsilon" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">一般の測度空間の <InlineMath math="L^p" /> の完備性は、測度論のリース＝フィッシャーの定理です。ここでは、本質的に有界な関数の空間を含めて確認します。</p>

            <ContentBox type="definition" title="Definition 2.2-2 (本質的有界関数の空間)">
                <p>測度空間 <InlineMath math="(\Omega, \mathcal{F}, \mu)" /> 上の可測関数 <InlineMath math="f" /> に対して、<b>本質的上限（essential supremum）</b>を</p>
                <BlockMath math="\|f\|_\infty = \inf\{ M \ge 0 \mid |f| \le M \text{ a.e.} \}" />
                <p>と定め、これが有限な関数を a.e. で同一視した空間を <InlineMath math="L^\infty(\mu)" />（<InlineMath math="L^\infty(\Omega)" /> とも書く）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (零集合の値は無視される)">
                <p><InlineMath math="[0,1]" /> 上で <InlineMath math="f" /> を、有理点では <InlineMath math="f(t) = 1/t" />（<InlineMath math="t = 0" /> では <InlineMath math="0" />）、無理点では <InlineMath math="f(t) = 1" /> と定める。有理数全体は零集合なので <InlineMath math="f = 1" /> a.e. であり、<InlineMath math="\|f\|_\infty = 1" /> である。各点で見ると <InlineMath math="f" /> は非有界だが、<InlineMath math="L^\infty" /> の元としては定数関数 <InlineMath math="1" /> と同じである。</p>
            </ContentBox>
            <p className="leading-relaxed">有界でない点を零集合に押し込められることを踏まえて、完備性をまとめて述べます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-3 (ルベーグ空間の完備性)">
                <p><InlineMath math="1 \le p \le \infty" /> に対して、<InlineMath math="L^p(\mu)" /> はバナッハ空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p < \infty" /> の場合はリース＝フィッシャーの定理である（3-3 測度論 の Theorem 4.4-1）。<InlineMath math="p = \infty" /> とし、<InlineMath math="(f_n)" /> をコーシー列とする。各 <InlineMath math="m, n" /> に対し、<InlineMath math="|f_m - f_n| > \|f_m - f_n\|_\infty" /> となる点の集合は零集合である。これら可算個の和集合 <InlineMath math="N" /> も零集合である。<InlineMath math="\Omega \setminus N" /> 上では <InlineMath math="(f_n)" /> は一様ノルムのコーシー列なので、Theorem 2.2-1 より有界な関数 <InlineMath math="f" /> に一様収束する。<InlineMath math="N" /> 上で <InlineMath math="f = 0" /> とおくと <InlineMath math="f" /> は可測で、<InlineMath math="\displaystyle \|f - f_n\|_\infty \le \sup_{\Omega \setminus N}|f - f_n| \to 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ノルムの選び方と完備性</h2>
            <p className="leading-relaxed">完備性は、集合だけでなくノルムの性質です。同じ集合でもノルムを変えると失われます。</p>

            <ContentBox type="example" title="Example 2.2-3 (積分ノルムで完備でない例)">
                <p><InlineMath math="C[0,1]" /> にノルム <InlineMath math="\|\cdot\|_1" /> を与える。<InlineMath math="f_n" /> を、<InlineMath math="[0, 1/2]" /> で <InlineMath math="0" />、<InlineMath math="[1/2 + 1/n, 1]" /> で <InlineMath math="1" />、その間は1次関数とする。<InlineMath math="m > n" /> で <InlineMath math="\|f_m - f_n\|_1 \le 1/(2n)" /> なのでコーシー列である。もし <InlineMath math="f \in C[0,1]" /> に収束すれば、<InlineMath math="L^1" /> の極限は <InlineMath math="[1/2, 1]" /> の定義関数と a.e. で一致するので、<InlineMath math="f" /> は <InlineMath math="[0,1/2)" /> で <InlineMath math="0" />、<InlineMath math="(1/2, 1]" /> で <InlineMath math="1" /> となり、連続性に反する。</p>
            </ContentBox>
            <p className="leading-relaxed">一方、滑らかな関数の空間は、導関数まで含めたノルムで完備になります。</p>

            <ContentBox type="example" title="Example 2.2-4 (連続微分可能関数の空間)">
                <p><InlineMath math="C^1[a,b]" /> にノルム <InlineMath math="\|f\|_{C^1} = \|f\|_\infty + \|f'\|_\infty" /> を与える。コーシー列 <InlineMath math="(f_n)" /> では <InlineMath math="f_n \to f" />、<InlineMath math="f_n' \to g" /> がともに一様収束し、項別微分の定理から <InlineMath math="f' = g" /> となる。よって <InlineMath math="C^1[a,b]" /> はバナッハ空間である。<InlineMath math="\|\cdot\|_\infty" /> だけでは、極限が微分可能でなくなるので完備にならない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="なぜルベーグ積分が必要だったか">
                <p>Example 2.2-3 の欠陥は、連続関数をリーマン積分可能な関数に広げても解消しません。積分ノルムで完備な空間を得るには、ルベーグ積分が必要です。測度論の主な成果の1つは、解析学に完備な積分ノルムの空間を与えたことにあります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>一様ノルムの空間 <InlineMath math="\ell^\infty(S)" />、<InlineMath math="C_b(S)" />、<InlineMath math="c_0" /> はバナッハ空間である（Theorem 2.2-1）。</li>
                    <li><InlineMath math="\ell^p" /> と <InlineMath math="L^p(\mu)" />（<InlineMath math="1 \le p \le \infty" />）はバナッハ空間である（Theorem 2.2-2、Theorem 2.2-3）。</li>
                    <li><InlineMath math="C[0,1]" /> は積分ノルムでは完備でない（Example 2.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
