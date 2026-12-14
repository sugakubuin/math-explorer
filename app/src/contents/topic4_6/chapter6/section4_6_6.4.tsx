import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PullbackOfForms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">微分形式の大きな利点は、どんな滑らかな写像でも引き戻せることです。しかも引き戻しは、ウェッジ積と外微分の両方を保ちます。積分の変数変換は、この性質の現れです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">1次形式の場合と同じように、高次の形式も、写像を使って値域側から定義域側へ移せます。写像が単射や全射である必要はありません。</p>
            <p className="leading-relaxed">この性質は、ベクトル場にはない形式の大きな利点です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">引き戻し</h2>

            <ContentBox type="definition" title="Definition 6.4-1 (引き戻し)">
                <p>滑らかな <InlineMath math="F : M \to N" /> と <InlineMath math="\omega \in \Omega^k(N)" /> に対し、次で定まる <InlineMath math="F^*\omega \in \Omega^k(M)" /> を <InlineMath math="F" /> による<b>引き戻し（pullback）</b>という。</p>
                <BlockMath math="\begin{aligned} &(F^*\omega)_p(v_1, \ldots, v_k) \\ &\quad = \omega_{F(p)}(dF_pv_1, \ldots, dF_pv_k) \end{aligned}" />
                <p><InlineMath math="k = 0" /> では <InlineMath math="F^*f = f \circ F" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (極座標)">
                <p><InlineMath math="F(r,\theta) = (r\cos\theta, r\sin\theta)" /> で <InlineMath math="dx \wedge dy" /> を引き戻すと</p>
                <BlockMath math="\begin{aligned} F^*(dx \wedge dy) &= (\cos\theta\,dr - r\sin\theta\,d\theta) \\ &\quad \wedge (\sin\theta\,dr + r\cos\theta\,d\theta) \\ &= r\,dr \wedge d\theta \end{aligned}" />
                <p>となる。</p>
            </ContentBox>
            <p className="leading-relaxed">引き戻しは、これまでの演算とすべて両立します。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (引き戻しの性質)">
                <p>次が成り立つ。</p>
                <p>(1) <InlineMath math="F^*(\omega \wedge \eta) = F^*\omega \wedge F^*\eta" /></p>
                <p>(2) <InlineMath math="(G \circ F)^* = F^* \circ G^*" /></p>
                <p>(3) <InlineMath math="F^*(d\omega) = d(F^*\omega)" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1)(2) は各点の線形写像 <InlineMath math="dF_p" /> による引き戻しの性質（多重線形代数学）と、連鎖律である。(3) 関数では <InlineMath math="F^*(df) = d(f \circ F)" /> である。局所的に <InlineMath math="\displaystyle \omega = \sum\omega_I\,dx^I" /> と書くと、(1) より</p>
                <BlockMath math="F^*\omega = \sum_I(\omega_I \circ F)\, dF^{i_1} \wedge \cdots \wedge dF^{i_k}" />
                <p>で、<InlineMath math="F^i = x^i \circ F" /> である。<InlineMath math="d(dF^i) = 0" /> と積の法則より、右辺の <InlineMath math="d" /> は <InlineMath math="\displaystyle \sum d(\omega_I \circ F) \wedge dF^{i_1} \wedge \cdots \wedge dF^{i_k}" /> となる。これは <InlineMath math="F^*(d\omega)" /> に等しい。座標の式から、<InlineMath math="F^*\omega" /> の滑らかさもわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">引き戻しが積と外微分の両方を保つので、座標表示の形式は、座標の式を代入して展開するだけで引き戻せます。計算は、ほとんど機械的に実行できます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">最高次の形式</h2>
            <p className="leading-relaxed">同じ次元の場合、<InlineMath math="n" />-形式の引き戻しにはヤコビ行列式が現れます。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (ヤコビ行列式)">
                <p><InlineMath math="n" /> 次元の座標をもつ開集合の間の滑らかな <InlineMath math="F" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &F^*(g\,dy^1 \wedge \cdots \wedge dy^n) \\ &\quad = (g \circ F)\det(DF)\, dx^1 \wedge \cdots \wedge dx^n \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>両辺は <InlineMath math="n" />-形式なので、<InlineMath math="(\partial_1, \ldots, \partial_n)" /> での値を比べればよい。左辺は <InlineMath math="(g \circ F)\det(dy^i(dF\,\partial_j))" /> で、<InlineMath math="dy^i(dF\,\partial_j)" /> はヤコビ行列の成分である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">絶対値がつかないことは、向きの情報が保たれていることを意味します。向きを逆にする写像で引き戻すと符号が変わるので、積分の理論では向きを指定する必要があります。</p>
            <p className="leading-relaxed">極座標の例では、面積の形式の引き戻しに因子 <InlineMath math="r" /> が現れます。重積分の変数変換でおなじみの因子が、代入と展開だけで自然に得られることを確認してください。</p>

            <p className="leading-relaxed">多変数の積分の変数変換公式には <InlineMath math="|\det DF|" /> が現れました。微分形式の引き戻しは、絶対値のつかない <InlineMath math="\det DF" /> を自動的に与えます。向きを考えれば両者は一致します。これが第7章の積分の定義の根拠です。</p>

            <ContentBox type="example" title="Example 6.4-2 (部分多様体への制限)">
                <p>包含写像 <InlineMath math="\iota : S^1 \to \mathbb{R}^2" /> による引き戻しは、形式を円周の接ベクトルに制限する操作である。<InlineMath math="\iota^*(x\,dx + y\,dy) = d(\iota^*(x^2+y^2))/2 = 0" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="なぜ形式は引き戻せるのか">
                <p>ベクトル場は、写像が単射や全射でないと移せません。形式は「移した先で測る」だけなので、どんな写像でも定義できます。コホモロジーが多様体の不変量になるのは、この自然さによります。</p>
            </ContentBox>
            <p className="leading-relaxed">引き戻しは、部分多様体への制限や座標変換を、1つの操作で扱います。次節では、外微分とリー微分を結ぶ公式を導きます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>引き戻しは、接ベクトルを写像の微分で移してから値を測る操作である（Definition 6.4-1）。</li>
                    <li>ウェッジ積、合成、外微分と両立する（Theorem 6.4-1）。</li>
                    <li>最高次の形式の引き戻しには、ヤコビ行列式が現れる（Proposition 6.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
