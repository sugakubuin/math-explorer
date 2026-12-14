import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function VolumeForms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">向き付けは、アトラスの代わりに「どこでも <InlineMath math="0" /> でない <InlineMath math="n" />-形式」1つで指定できます。この形式は、体積を測る基準にもなります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">向きのついたアトラスを直接指定するのは手間がかかります。どこでも消えない最高次の形式があれば、値の正負で向きを判定できるので、便利です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">体積形式と向き付け可能性</h2>

            <ContentBox type="definition" title="Definition 7.2-1 (体積形式)">
                <p><InlineMath math="n" /> 次元多様体の、どの点でも <InlineMath math="0" /> でない <InlineMath math="n" />-形式を<b>体積形式（volume form）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (標準体積形式)">
                <p><InlineMath math="\mathbb{R}^n" /> の <InlineMath math="dx^1 \wedge \cdots \wedge dx^n" /> は体積形式である。平面の極座標では <InlineMath math="r\,dr \wedge d\theta" /> と表され、<InlineMath math="r > 0" /> で <InlineMath math="0" /> にならない。</p>
            </ContentBox>
            <p className="leading-relaxed">体積形式があるかどうかで、向き付け可能性が判定できます。</p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (向き付け可能性の判定)">
                <p>滑らかな多様体 <InlineMath math="M" /> が向き付け可能であることは、体積形式をもつことと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>向きのついたアトラス <InlineMath math="(U_\alpha, x_\alpha)" /> と、従属する1の分割 <InlineMath math="\psi_\alpha" /> をとり、<InlineMath math="\displaystyle \Omega = \sum_\alpha\psi_\alpha\,dx_\alpha^1 \wedge \cdots \wedge dx_\alpha^n" /> とする。1つのチャートで表すと、各項の係数は <InlineMath math="\psi_\alpha" /> と正のヤコビ行列式の積で非負であり、どこかは正なので <InlineMath math="\Omega \ne 0" /> である。逆に <InlineMath math="\Omega" /> があるとき、連結なチャートで <InlineMath math="\Omega = f\,dx^1 \wedge \cdots \wedge dx^n" /> と書き、必要なら <InlineMath math="x^1" /> の符号を変えて <InlineMath math="f > 0" /> にする。このようなチャートの間では、Proposition 6.4-1 よりヤコビ行列式が正である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">体積形式 <InlineMath math="\Omega" /> を与えると、<InlineMath math="(v_1, \ldots, v_n)" /> が正の向きであることを <InlineMath math="\Omega(v_1, \ldots, v_n) > 0" /> で定められます。2つの体積形式は、<InlineMath math="\Omega' = h\Omega" /> という <InlineMath math="0" /> にならない関数倍の関係にあり、<InlineMath math="h > 0" /> のとき同じ向きを定めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定理の証明の一方向では、各チャートの座標の体積形式を1の分割で足し合わせます。向きがそろっているので、足しても打ち消し合わず、<InlineMath math="0" /> になりません。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">超曲面と射影空間</h2>

            <ContentBox type="proposition" title="Proposition 7.2-1 (正則な超曲面の向き)">
                <p><InlineMath math="c" /> が <InlineMath math="f : \mathbb{R}^{n+1} \to \mathbb{R}" /> の正則値ならば、<InlineMath math="S = f^{-1}(c)" /> は向き付け可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N = \mathrm{grad}\,f" /> は <InlineMath math="S" /> 上で <InlineMath math="0" /> でなく、<InlineMath math="T_pS = \mathrm{Ker}\,df_p" /> に直交する。<InlineMath math="\Omega = \iota_N(dx^1 \wedge \cdots \wedge dx^{n+1})" /> を <InlineMath math="S" /> に制限すると、<InlineMath math="T_pS" /> の基底 <InlineMath math="v_i" /> に対する値は <InlineMath math="\det(N, v_1, \ldots, v_n) \ne 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">球面では、体積形式を式で書けます。</p>

            <ContentBox type="example" title="Example 7.2-2 (球面の体積形式)">
                <p><InlineMath math="S^n" /> では外向き法線 <InlineMath math="x" /> を使って、次の体積形式を得る。</p>
                <BlockMath math="\omega_0 = \sum_{i=1}^{n+1}(-1)^{i-1}x^i\, dx^1 \wedge \cdots \widehat{dx^i} \cdots \wedge dx^{n+1}" />
                <p>対蹠写像 <InlineMath math="a(x) = -x" /> では、各項に符号が <InlineMath math="n+1" /> 回現れて <InlineMath math="a^*\omega_0 = (-1)^{n+1}\omega_0" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">超曲面では、法線の向きを選ぶことが、接空間の向きを選ぶことに対応します。関数の正則値の逆像として定まる超曲面は、勾配が法線を与えるので、向き付け可能になります。</p>
            <p className="leading-relaxed">射影空間の場合は、対蹠写像が球面の向きを保つかどうかが問題になります。対蹠写像は、すべての座標の符号を反転します。そのため、次元の偶奇によって、向きを保つかどうかが変わります。これが、射影空間の向き付けが次元の偶奇で分かれる理由です。具体的な低い次元で確かめると、射影直線は円周なので向き付け可能で、射影平面は向き付け不可能です。</p>

            <p className="leading-relaxed">対蹠写像の符号から、射影空間の向き付け可能性が決まります。</p>

            <ContentBox type="theorem" title="Theorem 7.2-2 (射影空間の向き付け)">
                <p><InlineMath math="\mathbb{R}P^n" />（<InlineMath math="n \ge 1" />）が向き付け可能であることは、<InlineMath math="n" /> が奇数であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\pi : S^n \to \mathbb{R}P^n" /> は局所微分同相で、<InlineMath math="\pi \circ a = \pi" /> である。<InlineMath math="n" /> が奇数なら <InlineMath math="a^*\omega_0 = \omega_0" /> なので、<InlineMath math="\pi" /> の局所逆写像で <InlineMath math="\omega_0" /> を引き戻したものは選び方によらず、体積形式を定める。<InlineMath math="n" /> が偶数で体積形式 <InlineMath math="\eta" /> があるとする。<InlineMath math="\pi^*\eta = g\,\omega_0" />、<InlineMath math="g \ne 0" /> と書ける。<InlineMath math="a^*\pi^*\eta = \pi^*\eta" /> と <InlineMath math="a^*\omega_0 = -\omega_0" /> より <InlineMath math="g(-x) = -g(x)" /> である。<InlineMath math="S^n" /> は連結なので、中間値の定理より <InlineMath math="g" /> は零点をもち、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="体積と密度">
                <p>向き付け不可能な多様体には体積形式がありません。それでも、符号を無視した「密度」という対象を使えば、関数の積分は定義できます。向きが必要なのは、流束のように符号をもつ量を積分する場面です。</p>
            </ContentBox>
            <p className="leading-relaxed">体積形式は、向きの指定と積分の基準という2つの役割をもちます。次節では、いよいよ微分形式の積分を定義します。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>体積形式は、どこでも <InlineMath math="0" /> でない <InlineMath math="n" />-形式である（Definition 7.2-1）。</li>
                    <li>向き付け可能性は、体積形式の存在と同値である（Theorem 7.2-1）。</li>
                    <li><InlineMath math="\mathbb{R}P^n" /> は、<InlineMath math="n" /> が奇数のときに限り向き付け可能である（Theorem 7.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
