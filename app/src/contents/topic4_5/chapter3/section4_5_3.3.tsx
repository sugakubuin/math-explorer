import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ProperConvexFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">値 <InlineMath math="\pm\infty" /> を許すと便利ですが、扱いを誤ると式が意味を失います。ここでは、使ってよい関数の範囲をはっきりさせます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">値が <InlineMath math="-\infty" /> の点があると、最小化の問題は意味を失います。また、すべての点で <InlineMath math="+\infty" /> の関数も役に立ちません。このような例外を除いたものが、理論の対象となる関数です。</p>
            <p className="leading-relaxed">そこで、扱う関数のクラスに名前を付けます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">有効定義域と真の凸関数</h2>
            <p className="leading-relaxed">以下では <InlineMath math="f : \mathbb{R}^n \to [-\infty, +\infty]" /> とし、エピグラフが凸のとき凸関数と呼びます。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (有効定義域・真の凸関数)">
                <p><InlineMath math="\mathrm{dom}\,f = \{x \mid f(x) < +\infty\}" /> を<b>有効定義域（effective domain）</b>という。<InlineMath math="\mathrm{dom}\,f \ne \emptyset" /> で、<InlineMath math="f" /> が値 <InlineMath math="-\infty" /> をとらないとき、<InlineMath math="f" /> は<b>真（proper）</b>であるという。真の凸関数を真凸関数という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (対数障壁)">
                <p><InlineMath math="x > 0" /> で <InlineMath math="f(x) = -\log x" />、<InlineMath math="x \le 0" /> で <InlineMath math="+\infty" /> とすると、<InlineMath math="f" /> は真凸関数で <InlineMath math="\mathrm{dom}\,f = (0,\infty)" /> である。<InlineMath math="x > 0" /> で <InlineMath math="-\infty" />、<InlineMath math="x = 0" /> で <InlineMath math="0" />、<InlineMath math="x < 0" /> で <InlineMath math="+\infty" /> とする関数は凸だが、真でない。</p>
            </ContentBox>
            <p className="leading-relaxed">有効定義域は、エピグラフを <InlineMath math="x" /> 座標に射影したものなので凸集合です。真でない凸関数は、非常に特殊な形をしています。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (真でない凸関数)">
                <p>凸関数 <InlineMath math="f" /> がある点で <InlineMath math="-\infty" /> をとるならば、<InlineMath math="\mathrm{ri}(\mathrm{dom}\,f)" /> のすべての点で <InlineMath math="f = -\infty" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(x_0) = -\infty" />、<InlineMath math="x \in \mathrm{ri}(\mathrm{dom}\,f)" /> とする。Theorem 1.4-2 より、<InlineMath math="x" /> は <InlineMath math="x_0" /> と、ある <InlineMath math="y \in \mathrm{dom}\,f" /> を結ぶ開線分上にある。<InlineMath math="x = (1-t)x_0 + ty" />、<InlineMath math="t < 1" /> とする。任意の <InlineMath math="M > 0" /> に対し <InlineMath math="(x_0, -M) \in \mathrm{epi}\,f" /> なので、<InlineMath math="r \ge f(y)" /> をとると <InlineMath math="f(x) \le -(1-t)M + tr" /> となる。<InlineMath math="M" /> は任意なので <InlineMath math="f(x) = -\infty" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、相対的内部の1点で有限な凸関数は真です。この事実は Chapter 6 の双対定理で使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定義域の端での値の定め方によって、閉であるかどうかが変わります。端の値を内部からの極限より大きくしても凸性は保たれますが、下半連続性は失われます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">閉真凸関数</h2>
            <p className="leading-relaxed">理論がもっともよく働くのは、次のクラスです。</p>

            <ContentBox type="definition" title="Definition 3.3-2 (閉真凸関数)">
                <p>下半連続な真凸関数を<b>閉真凸関数（closed proper convex function）</b>という。<InlineMath math="\mathbb{R}^n" /> 上の閉真凸関数の全体を <InlineMath math="\Gamma_0(\mathbb{R}^n)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-2 (閉でない真凸関数)">
                <p><InlineMath math="[-1,1]" /> の内部で <InlineMath math="0" />、<InlineMath math="x = \pm1" /> で <InlineMath math="1" />、外で <InlineMath math="+\infty" /> の関数は真凸だが下半連続でない。<InlineMath math="x = \pm1" /> の値を <InlineMath math="0" /> に直すと <InlineMath math="\Gamma_0(\mathbb{R})" /> に属する。</p>
            </ContentBox>
            <p className="leading-relaxed">閉真凸関数は、下からアフィン関数でおさえられます。これは共役関数を定義するときの土台になります。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (アフィン下界の存在)">
                <p><InlineMath math="f \in \Gamma_0(\mathbb{R}^n)" />、<InlineMath math="x_0 \in \mathrm{dom}\,f" />、<InlineMath math="\alpha < f(x_0)" /> とする。このとき、アフィン関数 <InlineMath math="\ell" /> で、<InlineMath math="\ell \le f" /> かつ <InlineMath math="\ell(x_0) > \alpha" /> となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(x_0, \alpha)" /> は閉凸集合 <InlineMath math="\mathrm{epi}\,f" /> に属さない。Theorem 2.2-1 より、<InlineMath math="(a, s)" /> と <InlineMath math="\gamma" /> で、すべての <InlineMath math="(x,t) \in \mathrm{epi}\,f" /> で</p>
                <BlockMath math="\langle a, x\rangle + st \le \gamma < \langle a, x_0\rangle + s\alpha" />
                <p>となるものがある。<InlineMath math="t" /> はいくらでも大きくできるので <InlineMath math="s \le 0" /> である。<InlineMath math="s = 0" /> とすると、<InlineMath math="x = x_0" /> で矛盾する。よって <InlineMath math="s = -1" /> と正規化でき、<InlineMath math="\ell(x) = \langle a, x\rangle - \gamma" /> が条件を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">閉真凸関数は、下にあるアフィン関数の全体から復元できることが、後の共役の理論で示されます。本節のアフィン下界の定理は、その最初の一歩です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">関数の演算</h2>
            <p className="leading-relaxed">凸性は、次の操作で保たれます。とくに第3の下限をとる操作は、双対性の議論の中心になります。</p>

            <ContentBox type="proposition" title="Proposition 3.3-2 (上限・和・周辺関数)">
                <p>(1) 凸関数の族の上限は凸である。</p>
                <p>(2) <InlineMath math="-\infty" /> をとらない凸関数の和は凸である。</p>
                <p>(3) <InlineMath math="F(x, y)" /> が <InlineMath math="(x,y)" /> の凸関数ならば、<InlineMath math="\displaystyle h(x) = \inf_y F(x, y)" /> は凸である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) エピグラフの共通部分である。</p>
                <p>(2) 凸性の不等式を、値 <InlineMath math="+\infty" /> を許して足し合わせる。</p>
                <p>(3) <InlineMath math="h(x_i) < t_i" />（<InlineMath math="i = 0,1" />）ならば、<InlineMath math="F(x_i, y_i) < t_i" /> となる <InlineMath math="y_i" /> がある。<InlineMath math="F" /> の凸性より、凸結合 <InlineMath math="x" /> で <InlineMath math="h(x) \le F(x, y) < (1-\lambda)t_0 + \lambda t_1" /> となる。ここから <InlineMath math="\mathrm{epi}\,h" /> の凸性が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">(3) の <InlineMath math="h" /> を<b>周辺関数（marginal function）</b>といいます。</p>

            <ContentBox type="example" title="Example 3.3-3 (距離関数)">
                <p>凸集合 <InlineMath math="C \ne \emptyset" /> に対し、<InlineMath math="F(x, u)" /> を <InlineMath math="u \in C" /> のとき <InlineMath math="\|x - u\|" />、それ以外で <InlineMath math="+\infty" /> とする。<InlineMath math="F" /> は凸なので、距離関数 <InlineMath math="\displaystyle d_C(x) = \inf_u F(x,u)" /> は凸である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="値の足し算の約束">
                <p><InlineMath math="(+\infty) + (-\infty)" /> は定義できません。真の関数に限れば、この組合せは現れません。和を考えるときは、つねに <InlineMath math="-\infty" /> をとらないことを確認します。また <InlineMath math="0 \cdot (+\infty)" /> の扱いは文脈によって約束が異なるので、係数が <InlineMath math="0" /> になる場合は別に述べます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>真凸関数は、<InlineMath math="-\infty" /> をとらず、有効定義域が空でない凸関数である（Definition 3.3-1）。</li>
                    <li>真でない凸関数は、定義域の相対的内部で <InlineMath math="-\infty" /> である（Proposition 3.3-1）。</li>
                    <li>閉真凸関数はアフィン下界をもつ（Theorem 3.3-1）。</li>
                    <li>上限、和、周辺関数をとる操作は凸性を保つ（Proposition 3.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
