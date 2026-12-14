import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_3_1 } from '../figures/Figures';

export default function DefinitionOfCupProduct() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">コホモロジー群の最大の特徴は、2つのコホモロジー類から、次数が足された1つの類を作る、積が定義できることです。これがカップ積で、コホモロジー群の全体 <InlineMath math="\displaystyle \bigoplus_n H^n(X)" /> に、環の構造を与えます。ホモロジー群の側には、このような積がありません。本節では、特異コチェインの間のカップ積を定義して、コホモロジー群へ移し、結合法則、単位元、自然性、次数つきの可換性を示します。以下、係数は、可換環 <InlineMath math="R" />（主に <InlineMath math="\mathbb{Z}" />）とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">カップ積の定義</h2>

            <p className="leading-relaxed">特異単体 <InlineMath math="\sigma : \Delta^{p+q} \to X" /> を、前の <InlineMath math="p" /> 辺と、後ろの <InlineMath math="q" /> 辺に分けます。<InlineMath math="\sigma|[v_{i_0}, \ldots, v_{i_k}]" /> は、<InlineMath math="\sigma" /> を、頂点 <InlineMath math="e_{i_0}, \ldots, e_{i_k}" /> のなす面（<InlineMath math="e_{i_0} < \cdots < e_{i_k}" />）に制限し、標準単体 <InlineMath math="\Delta^k" /> の特異単体とみなしたものです。</p>

            <ContentBox type="definition" title="Definition 6.3-1 (カップ積)">
                <p><InlineMath math="\varphi \in C^p(X; R)" />、<InlineMath math="\psi \in C^q(X; R)" /> に対し、<InlineMath math="\varphi \cup \psi \in C^{p+q}(X; R)" /> を、次で定める。</p>
                <BlockMath math="(\varphi \cup \psi)(\sigma) = \varphi\bigl(\sigma|[v_0, \ldots, v_p]\bigr) \cdot \psi\bigl(\sigma|[v_p, \ldots, v_{p+q}]\bigr)" />
                <p>これを、<b>カップ積（cup product）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (カップ積の例)">
                <p>(1) <InlineMath math="p = q = 0" /> のとき、0次コチェイン <InlineMath math="f, g" />（関数）のカップ積は、点ごとの積 <InlineMath math="(f \cup g)(x) = f(x) g(x)" /> である。</p>
                <p>(2) 1次コチェイン <InlineMath math="\varphi, \psi" /> と、2次元単体 <InlineMath math="\tau" /> に対し、<InlineMath math="(\varphi \cup \psi)(\tau) = \varphi(\tau_{01}) \psi(\tau_{12})" /> である。</p>
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<>1 次コチェインのカップ積。</>}>
                <Fig6_3_1 />
            </Figure>

            <p className="leading-relaxed">カップ積が、コホモロジー群に積を定めるための鍵は、次のライプニッツ則です。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (カップ積とコ境界作用素)">
                <p><InlineMath math="\varphi \in C^p(X; R)" />、<InlineMath math="\psi \in C^q(X; R)" /> に対し、次が成り立つ。</p>
                <BlockMath math="\delta(\varphi \cup \psi) = \delta \varphi \cup \psi + (-1)^p\, \varphi \cup \delta \psi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma : \Delta^{p+q+1} \to X" /> について、両辺を計算する。左辺は、<InlineMath math="\displaystyle \partial \sigma = \sum_{i=0}^{p+q+1} (-1)^i \sigma|[v_0, \ldots, \hat{v}_i, \ldots, v_{p+q+1}]" /> を使って、<InlineMath math="\displaystyle \sum_i (-1)^i (\varphi \cup \psi)(\sigma|[\ldots \hat{v}_i \ldots])" /> である。<InlineMath math="i \le p" /> の項は、<InlineMath math="(-1)^i \varphi(\sigma|[v_0, \ldots, \hat{v}_i, \ldots, v_{p+1}]) \psi(\sigma|[v_{p+1}, \ldots, v_{p+q+1}])" />、<InlineMath math="i \ge p + 1" /> の項は、<InlineMath math="(-1)^i \varphi(\sigma|[v_0, \ldots, v_p]) \psi(\sigma|[v_p, \ldots, \hat{v}_i, \ldots, v_{p+q+1}])" /> である。</p>
                <p>一方、<InlineMath math="(\delta \varphi \cup \psi)(\sigma)" /> は、<InlineMath math="i = 0, \ldots, p + 1" /> の和で、<InlineMath math="i \le p" /> の項は、上と一致し、<InlineMath math="i = p + 1" /> の項 <InlineMath math="(-1)^{p+1} \varphi(\sigma|[v_0, \ldots, v_p]) \psi(\sigma|[v_{p+1}, \ldots, v_{p+q+1}])" /> が加わる。<InlineMath math="(-1)^p (\varphi \cup \delta \psi)(\sigma)" /> は、<InlineMath math="i = p, \ldots, p + q + 1" /> の和で、<InlineMath math="(-1)^{p} (-1)^{i - p} = (-1)^i" /> の符号がつき、<InlineMath math="i \ge p + 1" /> の項は、上と一致し、<InlineMath math="i = p" /> の項 <InlineMath math="(-1)^p \varphi(\sigma|[v_0, \ldots, v_p]) \psi(\sigma|[v_{p+1}, \ldots, v_{p+q+1}])" /> が加わる。加わった2つの項は、符号が逆で打ち消し合うので、両辺は一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この式から、コサイクルどうしのカップ積は、コサイクルで、コバウンダリーとのカップ積は、コバウンダリーになることがわかります。</p>

            <ContentBox type="proposition" title="Proposition 6.3-2 (コホモロジー群のカップ積)">
                <p>カップ積は、双線型写像 <InlineMath math="\cup : H^p(X; R) \times H^q(X; R) \to H^{p+q}(X; R)" /> を定める。さらに、次が成り立つ。</p>
                <p>(1) 結合法則：<InlineMath math="(a \cup b) \cup c = a \cup (b \cup c)" /></p>
                <p>(2) 単位元：定数関数 <InlineMath math="1 \in H^0(X; R)" /> は、<InlineMath math="1 \cup a = a \cup 1 = a" /> を満たす。</p>
                <p>(3) 自然性：<InlineMath math="f^*(a \cup b) = f^* a \cup f^* b" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\delta \varphi = 0 = \delta \psi" /> ならば、Proposition 6.3-1 より、<InlineMath math="\delta (\varphi \cup \psi) = 0" /> である。<InlineMath math="\varphi' = \varphi + \delta \eta" /> のとき、<InlineMath math="\varphi' \cup \psi = \varphi \cup \psi + \delta (\eta \cup \psi)" /> で、<InlineMath math="\psi' = \psi + \delta \eta'" /> のとき、<InlineMath math="\varphi \cup \psi' = \varphi \cup \psi + (-1)^p \delta (\varphi \cup \eta')" /> である。よって、カップ積は、類に対して、定まる。</p>
                <p>(1) コチェインのレベルで、<InlineMath math="((\varphi \cup \psi) \cup \chi)(\sigma)" /> も、<InlineMath math="(\varphi \cup (\psi \cup \chi))(\sigma)" /> も、<InlineMath math="\varphi, \psi, \chi" /> を、<InlineMath math="\sigma" /> の連続する3つの面（共通の頂点で接する）に作用させた値の積で、一致する。(2) 定数関数 <InlineMath math="1" /> の値が <InlineMath math="1" /> であることから、<InlineMath math="(1 \cup \varphi)(\sigma) = 1 \cdot \varphi(\sigma)" /> である。(3) <InlineMath math="f_\#(\sigma) = f \circ \sigma" /> の前の面と後ろの面は、<InlineMath math="\sigma" /> の対応する面に <InlineMath math="f" /> を合成したものなので、<InlineMath math="f^\#(\varphi \cup \psi) = f^\# \varphi \cup f^\# \psi" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">カップ積によって、コホモロジー群の全体が環になります。</p>

            <ContentBox type="definition" title="Definition 6.3-2 (コホモロジー環)">
                <p>次数つきの群 <InlineMath math="\displaystyle H^*(X; R) = \bigoplus_{n \ge 0} H^n(X; R)" /> を、カップ積を積として、環とみなしたものを、<b>コホモロジー環（cohomology ring）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-2 (コホモロジー環の例)">
                <p>(1) 1点のコホモロジー環は <InlineMath math="R" /> である。</p>
                <p>(2) 球面 <InlineMath math="S^n" />（<InlineMath math="n \ge 1" />）では、<InlineMath math="H^*(S^n) = \mathbb{Z} \oplus \mathbb{Z} a" />（<InlineMath math="a \in H^n" />）で、<InlineMath math="a \cup a \in H^{2n} = 0" /> である。<InlineMath math="H^*(S^n) \cong \mathbb{Z}[a]/(a^2)" /> と書ける。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">次数つき可換性</h2>

            <p className="leading-relaxed">カップ積は、一般には可換ではなく、次数に応じた符号がつきます。これを示すには、単体の頂点の順序を逆にする写像が、恒等写像とホモトピックであることを使います。</p>

            <ContentBox type="lemma" title="Lemma 6.3-1 (逆順写像)">
                <p>特異単体 <InlineMath math="\sigma : \Delta^n \to X" /> に対し、頂点の順序を逆にして得る単体を <InlineMath math="\bar{\sigma}(t_0, \ldots, t_n) = \sigma(t_n, \ldots, t_0)" /> とし、<InlineMath math="\rho(\sigma) = \varepsilon_n \bar{\sigma}" />（<InlineMath math="\varepsilon_n = (-1)^{n(n+1)/2}" />）とおく。<InlineMath math="\rho : C_*(X) \to C_*(X)" /> は鎖写像で、恒等写像と鎖ホモトピックである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \partial \bar{\sigma} = \sum_i (-1)^i \overline{\sigma|[\ldots \hat{v}_{n-i} \ldots]}" /> を、<InlineMath math="j = n - i" /> と置き換えて、<InlineMath math="\varepsilon_n (-1)^{n-j} = \varepsilon_{n-1} (-1)^j" /> を確かめると、<InlineMath math="\partial \rho = \rho \partial" /> を得る。</p>
                <p>鎖ホモトピーは、標準単体 <InlineMath math="\iota_n : \Delta^n \to \Delta^n" /> を使って、帰納的に作る。<InlineMath math="P(\iota_n) \in C_{n+1}(\Delta^n)" /> を、<InlineMath math="\partial P(\iota_n) = \rho \iota_n - \iota_n - P(\partial \iota_n)" /> を満たすようにとる（右辺はサイクルで、<InlineMath math="\Delta^n" /> は可縮なので、境界である。<InlineMath math="n = 0" /> では <InlineMath math="\rho = \mathrm{id}" />、<InlineMath math="P = 0" />）。任意の <InlineMath math="\sigma" /> に対し、<InlineMath math="P(\sigma) = \sigma_\# P(\iota_n)" /> とおくと、鎖ホモトピーを得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題から、カップ積の、次数つき可換性が示されます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (カップ積の次数つき可換性)">
                <p>可換環 <InlineMath math="R" /> を係数とするとき、<InlineMath math="a \in H^p(X; R)" />、<InlineMath math="b \in H^q(X; R)" /> に対して、次が成り立つ。</p>
                <BlockMath math="a \cup b = (-1)^{pq}\, b \cup a" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\rho^\# \varphi = \varphi \circ \rho" /> とおく。<InlineMath math="\sigma : \Delta^{p+q} \to X" /> に対し、<InlineMath math="(\rho^\# \varphi \cup \rho^\# \psi)(\sigma) = \varepsilon_p \varepsilon_q\, \varphi(\sigma|[v_p, \ldots, v_0])\, \psi(\sigma|[v_{p+q}, \ldots, v_p])" /> である。一方、<InlineMath math="\rho^\#(\psi \cup \varphi)(\sigma) = \varepsilon_{p+q}\, (\psi \cup \varphi)(\bar{\sigma}) = \varepsilon_{p+q}\, \psi(\sigma|[v_{p+q}, \ldots, v_p])\, \varphi(\sigma|[v_p, \ldots, v_0])" /> である。<InlineMath math="R" /> が可換なので、次を得る。</p>
                <BlockMath math="\rho^\# \varphi \cup \rho^\# \psi = \varepsilon_p \varepsilon_q \varepsilon_{p+q}\; \rho^\#(\psi \cup \varphi)" />
                <p><InlineMath math="\varepsilon_p \varepsilon_q \varepsilon_{p+q} = (-1)^{pq}" /> である（指数の和は <InlineMath math="p^2 + p + q^2 + q + pq" /> で、<InlineMath math="p^2 + p" /> と <InlineMath math="q^2 + q" /> は偶数なので、<InlineMath math="pq" /> と偶奇が一致する）。Lemma 6.3-1 より、<InlineMath math="\rho^\#" /> はコホモロジーで恒等写像を導くので、<InlineMath math="a \cup b = (-1)^{pq} b \cup a" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">可換性から、次のことがわかります。</p>

            <ContentBox type="example" title="Example 6.3-3 (可換性の帰結)">
                <p>(1) <InlineMath math="a \in H^p(X; \mathbb{Z})" /> の次数 <InlineMath math="p" /> が奇数のとき、<InlineMath math="a \cup a = -a \cup a" /> から、<InlineMath math="2 (a \cup a) = 0" /> である。<InlineMath math="H^{2p}(X; \mathbb{Z})" /> に位数2の元がなければ、<InlineMath math="a \cup a = 0" /> である。</p>
                <p>(2) 異なる次数の元の積は、順序によって符号が変わる。<InlineMath math="H^1" /> の2つの元 <InlineMath math="\alpha, \beta" /> では、<InlineMath math="\alpha \cup \beta = -\beta \cup \alpha" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">カップ積の意味について、整理しておきます。</p>

            <ContentBox type="remark" title="カップ積の意義">
                <p>ホモロジー群は、グラフのサイクルの数のような、位相的な穴の個数を数える群でした。コホモロジー環は、その穴どうしが、どのように組み合わさるかも記録します。例えば、2次元の穴と、1次元の穴が、「つながって」3次元の穴になるかどうかが、積の値に現れます。第6.4節では、コホモロジー群が同型で、ホモロジー群も同型なのに、環として異なる、ホモトピー同値でない空間の例を見ます。なお、<InlineMath math="p, q" /> が偶数のときは、符号が付かないので、偶数次数のコホモロジー群は、可換環をなします。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>カップ積は、コチェインの前の <InlineMath math="p" /> 辺と、後ろの <InlineMath math="q" /> 辺の値の積で定義される（Definition 6.3-1）。</li>
                    <li>ライプニッツ則 <InlineMath math="\delta(\varphi \cup \psi) = \delta \varphi \cup \psi + (-1)^p \varphi \cup \delta \psi" /> から、コホモロジー群の積が定まる（Proposition 6.3-1）。</li>
                    <li>この積は、結合的で、単位元をもち、自然である（Proposition 6.3-2）。</li>
                    <li>次数つき可換である：<InlineMath math="a \cup b = (-1)^{pq} b \cup a" />（Theorem 6.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
