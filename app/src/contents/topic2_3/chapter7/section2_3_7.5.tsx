import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AscoliArzela() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">有界な数列は、収束する部分列をもちます（ボルツァーノ＝ワイエルシュトラスの定理）。関数の列でも同じことがいえるでしょうか。一様有界というだけでは足りません。本節では、必要な追加条件である同程度連続性と、アスコリ＝アルツェラの定理を学びます。以下、<InlineMath math="I = [a, b]" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同程度連続性</h2>
            <p className="leading-relaxed">まず、有界なだけでは不十分な例を見ます。</p>

            <ContentBox type="example" title="Example 7.5-1 (一様収束する部分列がない列)">
                <p><InlineMath math="[0, 1]" /> 上の <InlineMath math="f_n(x) = x^n" /> は、すべて <InlineMath math="|f_n| \leq 1" /> を満たす。各点極限は <InlineMath math="x < 1" /> で <InlineMath math="0" />、<InlineMath math="x = 1" /> で <InlineMath math="1" /> となり不連続である。どの部分列の極限も同じなので、一様収束する部分列は存在しない。</p>
            </ContentBox>
            <p className="leading-relaxed">この例では、<InlineMath math="n" /> が大きいほど <InlineMath math="x = 1" /> の近くで急に変化します。すべての関数が「同じ程度に」連続であることを要求します。</p>

            <ContentBox type="definition" title="Definition 7.5-1 (一様有界と同程度連続)">
                <p><InlineMath math="I" /> 上の関数の族 <InlineMath math="\mathcal{F}" /> について、次のように定める。</p>
                <p>(1) ある <InlineMath math="M" /> があって、すべての <InlineMath math="f \in \mathcal{F}" /> と <InlineMath math="x \in I" /> で <InlineMath math="|f(x)| \leq M" /> のとき、<InlineMath math="\mathcal{F}" /> は<b>一様有界（uniformly bounded）</b>であるという。</p>
                <p>(2) 任意の <InlineMath math="\varepsilon > 0" /> に対して、ある <InlineMath math="\delta > 0" /> があり、すべての <InlineMath math="f \in \mathcal{F}" /> と <InlineMath math="|x - y| < \delta" /> を満たす <InlineMath math="x, y \in I" /> で <InlineMath math="|f(x) - f(y)| < \varepsilon" /> となるとき、<InlineMath math="\mathcal{F}" /> は<b>同程度連続（等連続、equicontinuous）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.5-2 (導関数が一様に有界な族)">
                <p><InlineMath math="\mathcal{F}" /> の元がすべて微分可能で <InlineMath math="|f'| \leq L" /> ならば、平均値の定理より <InlineMath math="|f(x) - f(y)| \leq L |x - y|" /> である。<InlineMath math="\delta = \varepsilon / L" /> がすべての <InlineMath math="f" /> に共通にとれるので、<InlineMath math="\mathcal{F}" /> は同程度連続である。<InlineMath math="x^n" /> の族では、導関数 <InlineMath math="n x^{n-1}" /> は一様に有界でない。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\delta" /> が <InlineMath math="x" /> にも <InlineMath math="f" /> にもよらないことが重要です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アスコリ＝アルツェラの定理</h2>
            <p className="leading-relaxed">証明は、可算個の点で順に部分列を選ぶ「対角線論法」と、同程度連続性による補間の2段階です。</p>

            <ContentBox type="theorem" title="Theorem 7.5-1 (アスコリ＝アルツェラの定理)">
                <p><InlineMath math="I" /> 上の関数列 <InlineMath math="(f_n)" /> が一様有界かつ同程度連続ならば、<InlineMath math="I" /> 上で一様収束する部分列をもつ。極限は連続関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I" /> の有理点と端点を並べて <InlineMath math="r_1, r_2, \ldots" /> とする。数列 <InlineMath math="f_n(r_1)" /> は有界なので、収束する部分列がある。対応する関数列を <InlineMath math="f_{1,n}" /> とする。次に <InlineMath math="f_{1,n}(r_2)" /> から収束する部分列 <InlineMath math="f_{2,n}" /> を選ぶ。これを繰り返し、<InlineMath math="g_n = f_{n,n}" /> とおく。<InlineMath math="g_n" /> は第 <InlineMath math="k" /> 項以降が <InlineMath math="f_{k,n}" /> の部分列なので、すべての <InlineMath math="r_k" /> で収束する。</p>
                <p><InlineMath math="\varepsilon > 0" /> をとり、同程度連続性の <InlineMath math="\delta" /> を選ぶ。有限個の点 <InlineMath math="r_1, \ldots, r_K" /> をとって、<InlineMath math="I" /> のどの点も、そのどれかから <InlineMath math="\delta" /> 未満の距離にあるようにする。十分大きい <InlineMath math="m, n" /> では、<InlineMath math="k \leq K" /> のすべてで <InlineMath math="|g_m(r_k) - g_n(r_k)| < \varepsilon" /> となる。任意の <InlineMath math="x" /> に <InlineMath math="\delta" /> 未満の <InlineMath math="r_k" /> をとると、次を得る。</p>
                <BlockMath math="\begin{aligned} |g_m(x) - g_n(x)| &\leq |g_m(x) - g_m(r_k)| \\ &\quad + |g_m(r_k) - g_n(r_k)| \\ &\quad + |g_n(r_k) - g_n(x)| < 3\varepsilon \end{aligned}" />
                <p>よって <InlineMath math="g_n" /> は一様コーシー列であり、一様収束する。極限の連続性は、一様収束が連続性を保つことから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">条件は、部分列を取り出すために本質的です。</p>

            <ContentBox type="example" title="Example 7.5-3 (条件の確認)">
                <p><InlineMath math="f_n(x) = \sin(nx)/n" /> は <InlineMath math="|f_n| \leq 1" />、<InlineMath math="|f_n'| \leq 1" /> を満たすので定理が使える。実際、列全体が <InlineMath math="0" /> に一様収束する。一方 <InlineMath math="g_n(x) = \sin(nx)" /> は一様有界だが、<InlineMath math="[0, \pi]" /> で同程度連続でない。<InlineMath math="x = 0" /> と <InlineMath math="x = \pi/(2n)" /> は近づくが、値の差は常に <InlineMath math="1" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定理の応用</h2>
            <p className="leading-relaxed">「最小値や解の存在」を、近似列から部分列を取り出して示すのが典型的な使い方です。</p>

            <ContentBox type="proposition" title="Proposition 7.5-1 (リプシッツ関数上の最大化)">
                <p><InlineMath math="L, M > 0" /> とし、<InlineMath math="\mathcal{K}" /> を <InlineMath math="I" /> 上の関数で <InlineMath math="|f| \leq M" /> と <InlineMath math="|f(x) - f(y)| \leq L |x - y|" /> を満たすものの全体とする。汎関数 <InlineMath math="\displaystyle J(f) = \int_a^b F(f(x))\, dx" />（<InlineMath math="F" /> は連続）は、<InlineMath math="\mathcal{K}" /> 上で最大値をとる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> は <InlineMath math="[-M, M]" /> で有界なので、<InlineMath math="\displaystyle s = \sup_{\mathcal{K}} J" /> は有限である。<InlineMath math="J(f_n) \to s" /> となる列 <InlineMath math="f_n \in \mathcal{K}" /> をとる。<InlineMath math="\mathcal{K}" /> は一様有界かつ同程度連続なので、Theorem 7.5-1 より一様収束する部分列がある。極限 <InlineMath math="f" /> は2つの不等式を保つので <InlineMath math="f \in \mathcal{K}" /> である。<InlineMath math="F" /> は <InlineMath math="[-M, M]" /> で一様連続なので <InlineMath math="F(f_n)" /> も一様収束し、積分と極限を交換して <InlineMath math="J(f) = s" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">同じ論法は、微分方程式の解の存在を示すペアノの定理でも使います（2-6 微分方程式I）。</p>

            <ContentBox type="remark" title="コンパクト性としての理解">
                <p>定理は、連続関数の空間 <InlineMath math="C(I)" /> の部分集合が、一様収束の距離で相対コンパクトになる条件を与えています。有限次元では有界閉集合がコンパクトでしたが、無限次元では有界性だけでは足りません。距離空間の全有界性との関係は 2-5 位相空間論、関数解析での役割は 4-1 関数解析 で扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>一様有界なだけでは、一様収束する部分列があるとは限らない。</li>
                    <li>一様有界かつ同程度連続な関数列は、一様収束する部分列をもつ。</li>
                    <li>導関数やリプシッツ定数が一様に有界なら、同程度連続である。</li>
                    <li>定理は、最大値や解の存在を示す道具になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
