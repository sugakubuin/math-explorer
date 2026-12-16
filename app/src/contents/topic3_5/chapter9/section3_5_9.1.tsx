import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WeakSolutionsIntro() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ここまでは、方程式に現れる導関数がすべて存在して連続な「古典解」を扱ってきました。しかし、物理的に自然な解が古典解にならない場面は少なくありません。この最終章では、解の概念を広げる弱解、解の滑らかさ（正則性）、解の存在定理、問題の適切性という、偏微分方程式の理論の基本的な考え方を概観します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">衝撃波のような不連続な現象や、角をもつ形の弦の振動は、実際に起こります。これらを解として認めないと、方程式は現実を記述できません。そこで、微分できない関数にも「方程式を満たす」という意味を与えることを考えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">古典解の限界</h2>

            <p className="leading-relaxed">
                まず、古典解の枠組みでは扱えない例を見ます。
            </p>

            <ContentBox type="example" title="Example 9.1-1 (古典解の限界)">
                <p>(1) バーガーズ方程式 <InlineMath math="u_t + uu_x = 0" /> では、滑らかな初期値から出発しても特性曲線が交わり、有限時間で解が不連続になる（§4.3）。その後の衝撃波は微分可能でないので、古典解ではない。</p>
                <p>(2) 弦をつまんで離すと、初期変位 <InlineMath math="f(x) = 1 - |x|" />（<InlineMath math="|x| \le 1" />）のような角のある形になる。<InlineMath math="|x|" /> は原点で微分できず、<InlineMath math="f''" /> は存在しないので、ダランベールの公式の <InlineMath math="u" /> は古典解にならない。しかし弦の運動としては自然な解である。</p>
            </ContentBox>

            <p className="leading-relaxed">部分積分をすると微分の行き先が移るので、解自体は微分できなくてもよくなります。</p>

            <p className="leading-relaxed">
                解決の方法は、導関数を解からテスト関数に部分積分で移すことです。<InlineMath math="\Omega \subset \mathbb{R}^n" /> を開集合とし、多重指数 <InlineMath math="\alpha" /> に対して <InlineMath math="\partial^\alpha = \partial_1^{\alpha_1}\cdots\partial_n^{\alpha_n}" /> と書きます。
            </p>

            <ContentBox type="definition" title="Definition 9.1-1 (テスト関数と弱解)">
                <p><InlineMath math="\Omega" /> 内にコンパクトな台を持つ <InlineMath math="C^\infty" /> 関数全体を <InlineMath math="C_c^\infty(\Omega)" /> と書き、その元を<b>テスト関数</b>という。定数係数の線形微分作用素 <InlineMath math="\displaystyle L = \sum_{|\alpha|\le k}a_\alpha\partial^\alpha" /> に対し、</p>
                <BlockMath math="L^* = \sum_{|\alpha|\le k}(-1)^{|\alpha|}a_\alpha\partial^\alpha" />
                <p>を<b>形式的共役</b>という。局所可積分な関数 <InlineMath math="u, f" /> が、すべてのテスト関数 <InlineMath math="\varphi" /> に対して</p>
                <BlockMath math="\int_\Omega u\,L^*\varphi\,dx = \int_\Omega f\varphi\,dx" />
                <p>を満たすとき、<InlineMath math="u" /> を <InlineMath math="Lu = f" /> の<b>弱解</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.1-2 (2 階微分を持たない弱解)">
                <p><InlineMath math="u = x|x|/2" /> とする。<InlineMath math="u' = |x|" /> は連続だが、原点で微分できないので <InlineMath math="u" /> は <InlineMath math="C^2" /> 級でない。<InlineMath math="L = d^2/dx^2" /> では <InlineMath math="L^* = L" /> であり、<InlineMath math="u" /> は <InlineMath math="C^1" /> 級なので 1 回部分積分すると</p>
                <BlockMath math="\begin{aligned} \int u\varphi''\,dx &= -\int|x|\varphi'\,dx \\ &= -\int_0^\infty x\varphi'\,dx + \int_{-\infty}^0x\varphi'\,dx \\ &= \int_0^\infty\varphi\,dx - \int_{-\infty}^0\varphi\,dx \end{aligned}" />
                <p>である。これは <InlineMath math="\int\mathrm{sgn}(x)\varphi\,dx" /> に等しいので、<InlineMath math="u" /> は <InlineMath math="u'' = \mathrm{sgn}\,x" /> の弱解である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.1-3 (不連続な弱解)">
                <p><InlineMath math="H" /> をヘヴィサイド関数（<InlineMath math="s > 0" /> で 1、<InlineMath math="s < 0" /> で 0）とし、<InlineMath math="u = H(x - t)" /> とする。<InlineMath math="L = \partial_t + \partial_x" /> では <InlineMath math="L^* = -(\partial_t + \partial_x)" /> である。<InlineMath math="s = x - t" />、<InlineMath math="\tau = t" /> と変数変換すると <InlineMath math="\partial_t + \partial_x = \partial_\tau" /> で、ヤコビアンは 1 なので</p>
                <BlockMath math="\int\!\!\int u\,L^*\varphi\,dx\,dt = -\int_0^\infty\Big(\int_{-\infty}^\infty\partial_\tau\tilde{\varphi}\,d\tau\Big)ds = 0" />
                <p>である（<InlineMath math="\tilde{\varphi}(s, \tau) = \varphi(s + \tau, \tau)" /> はコンパクトな台を持つ）。よって不連続な <InlineMath math="u" /> は輸送方程式 <InlineMath math="u_t + u_x = 0" /> の弱解であり、段差が速さ 1 で右に進む様子を表す。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定義を広げるときには、守るべきことが2つあります。もともとの解が引き続き解であることと、十分に滑らかな弱解は元の意味の解になることです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">弱解と古典解の関係</h2>

            <p className="leading-relaxed">
                弱解は古典解の一般化になっていなければなりません。次の命題がそれを保証します。
            </p>

            <ContentBox type="proposition" title="Proposition 9.1-1 (弱解と古典解)">
                <p><InlineMath math="L" /> を <InlineMath math="k" /> 階の定数係数線形微分作用素、<InlineMath math="f" /> を連続関数とする。</p>
                <p>(1) <InlineMath math="u \in C^k(\Omega)" /> が <InlineMath math="Lu = f" /> を各点で満たせば、<InlineMath math="u" /> は弱解である。</p>
                <p>(2) <InlineMath math="u \in C^k(\Omega)" /> が弱解ならば、<InlineMath math="Lu = f" /> が各点で成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>部分積分。</b> <InlineMath math="u \in C^k(\Omega)" />、<InlineMath math="\varphi \in C_c^\infty(\Omega)" /> とする。<InlineMath math="\varphi" /> の台はコンパクトなので境界項は現れず、各変数について <InlineMath math="|\alpha|" /> 回部分積分すると <InlineMath math="\int\partial^\alpha u\,\varphi = (-1)^{|\alpha|}\int u\,\partial^\alpha\varphi" /> である。よって</p>
                <BlockMath math="\int_\Omega(Lu)\varphi\,dx = \int_\Omega u\,L^*\varphi\,dx" />
                <p>である。</p>
                <p>(1) <InlineMath math="Lu = f" /> なら左辺は <InlineMath math="\int f\varphi" /> なので、<InlineMath math="u" /> は弱解である。</p>
                <p>(2) 弱解なら、上の式から <InlineMath math="w = Lu - f" /> は連続で、すべてのテスト関数について <InlineMath math="\int w\varphi = 0" /> である。ある点 <InlineMath math="x_0" /> で <InlineMath math="w(x_0) > 0" /> とすると、連続性から小さな球 <InlineMath math="B" /> で <InlineMath math="w > 0" /> である。<InlineMath math="B" /> に台を持ち <InlineMath math="\varphi \ge 0" />、<InlineMath math="\varphi(x_0) > 0" /> のテスト関数をとると <InlineMath math="\int w\varphi > 0" /> となり矛盾する。<InlineMath math="w(x_0) < 0" /> も同様なので <InlineMath math="w = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 9.1-1 (2) の角のある弦の振動が、弱解として扱えることを確かめます。
            </p>

            <ContentBox type="example" title="Example 9.1-4 (角のある初期値の波)">
                <p><InlineMath math="c = 1" />、<InlineMath math="f = |x|" />、<InlineMath math="g = 0" /> のダランベールの公式 <InlineMath math="u = (|x + t| + |x - t|)/2" /> は、原点を通る特性直線上で微分できない。<InlineMath math="L = \partial_t^2 - \partial_x^2 = L^*" /> とし、<InlineMath math="\xi = x + t" />、<InlineMath math="\eta = x - t" /> と変数変換すると <InlineMath math="L = -4\partial_\xi\partial_\eta" />、<InlineMath math="dx\,dt = \frac{1}{2}d\xi\,d\eta" /> である。局所可積分な <InlineMath math="F" /> について</p>
                <BlockMath math="\int\!\!\int F(\xi)L\varphi\,dx\,dt = -2\int F(\xi)\Big(\int\partial_\eta\varphi_\xi\,d\eta\Big)d\xi = 0" />
                <p>であり（内側の積分はコンパクトな台を持つ関数の微分の積分）、<InlineMath math="G(\eta)" /> の項も同様である。よって <InlineMath math="u" /> は波動方程式の弱解であり、角は特性直線に沿って速さ 1 で伝わる。</p>
            </ContentBox>

            <p className="leading-relaxed">弱解を認めることで、解の存在を示すのはずっと容易になります。その代わり、得られた解がどの程度滑らかかを、あとから調べる必要が生じます。次節ではこの問題を扱います。</p>

            <p className="leading-relaxed">
                弱解の理論を本格的に展開するには、適切な関数空間が必要です。
            </p>

            <ContentBox type="remark" title="ソボレフ空間との接続">
                <p>弱解の考え方を導関数そのものに使うと「弱導関数」が定義でき、<InlineMath math="k" /> 階までの弱導関数が 2 乗可積分な関数の空間をソボレフ空間 <InlineMath math="H^k = W^{k,2}" /> といいます。<InlineMath math="H^k" /> はヒルベルト空間で、楕円型方程式の弱解の存在はラックス＝ミルグラムの定理から保証されます。これらは関数解析で扱います。保存則の弱解（Definition 4.3-2）も同じ考え方に基づいています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「弱解の概念と動機」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §9.2 では「楕円型方程式の正則性」を扱います。
            </p>

            <ContentBox type="note" title="§9.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>衝撃波や角のある波など、物理的に自然な解が古典解にならない場合がある。</li>
                    <li>弱解は、導関数をテスト関数に移した等式 <InlineMath math="\int uL^*\varphi = \int f\varphi" /> で定義される。</li>
                    <li>古典解は弱解であり、十分滑らかな弱解は古典解である。</li>
                    <li>弱解の自然な枠組みはソボレフ空間であり、関数解析の方法で存在が示される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
