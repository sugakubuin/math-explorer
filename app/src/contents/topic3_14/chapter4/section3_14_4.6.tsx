import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RuledAndDevelopableSurfaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">直線を動かしてできる曲面は、建築や板金の設計でよく使われます。本節では、この線織面のガウス曲率を調べ、紙を伸ばさずに曲げて作れる可展面を分類します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線織面とガウス曲率</h2>
            <p className="leading-relaxed">曲線に沿って直線が動くと、曲面ができます。</p>

            <ContentBox type="definition" title="Definition 4.6-1 (線織面)">
                <p>空間曲線 <InlineMath math="c(u)" /> と単位ベクトル場 <InlineMath math="w(u)" /> を使って、次の形に表される曲面を<b>線織面（せんしきめん、ruled surface）</b>という。<InlineMath math="c" /> を<b>準線（directrix）</b>、各直線 <InlineMath math="v \mapsto c(u) + v w(u)" /> を<b>母線（ruling）</b>という。</p>
                <BlockMath math="\sigma(u, v) = c(u) + v\, w(u)" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.6-1 (柱面・円錐・一葉双曲面)">
                <p><InlineMath math="w" /> が定ベクトルなら柱面、<InlineMath math="c" /> が定点なら錐面である。一葉双曲面 <InlineMath math="x^2 + y^2 - z^2 = 1" /> は、<InlineMath math="c(u) = (\cos u, \sin u, 0)" />、母線の方向 <InlineMath math="(-\sin u, \cos u, 1)/\sqrt{2}" /> の線織面である。</p>
            </ContentBox>
            <p className="leading-relaxed">母線に沿う2階微分が <InlineMath math="0" /> であることから、曲率の符号が決まります。</p>

            <ContentBox type="proposition" title="Proposition 4.6-1 (線織面のガウス曲率)">
                <p>正則な線織面のガウス曲率は <InlineMath math="K \leq 0" /> である。<InlineMath math="K = 0" /> となる条件は、次の行列式が <InlineMath math="0" /> になることである。</p>
                <BlockMath math="\det \bigl( c'(u), w(u), w'(u) \bigr) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma_{vv} = 0" /> なので <InlineMath math="n = 0" /> であり、<InlineMath math="K = -m^2/(EG - F^2) \leq 0" /> となる。<InlineMath math="\sigma_{uv} = w'" />、<InlineMath math="\sigma_u \times \sigma_v = (c' + v w') \times w" /> なので、次を得る。</p>
                <BlockMath math="m = \langle \sigma_{uv}, N \rangle = \frac{\det(w', c', w)}{|\sigma_u \times \sigma_v|}" />
                <p><InlineMath math="\det(w', w', w) = 0" /> を使った。よって <InlineMath math="K = 0" /> は <InlineMath math="\det(c', w, w') = 0" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">同じ母線に沿うどの点でも、条件は同じになります。</p>

            <ContentBox type="definition" title="Definition 4.6-2 (可展面)">
                <p>ガウス曲率が恒等的に <InlineMath math="0" /> である線織面を<b>可展面（developable surface）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.6-2 (可展面とそうでない面)">
                <p>柱面では <InlineMath math="w' = 0" /> なので可展面である。一葉双曲面では行列式が <InlineMath math="0" /> でなく、<InlineMath math="K < 0" /> で可展面でない。双曲放物面 <InlineMath math="z = xy" /> も線織面だが、<InlineMath math="K < 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">可展面では、母線に沿って接平面が変化しません。これが平面に展開できる理由の1つです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可展面の分類</h2>
            <p className="leading-relaxed">代表的な可展面は、柱面と錐面のほかにもう1つあります。曲線の接線がつくる曲面です。</p>

            <ContentBox type="example" title="Example 4.6-3 (接線曲面)">
                <p>曲率が <InlineMath math="0" /> でない曲線 <InlineMath math="\gamma" /> に対し、<InlineMath math="\sigma(u, v) = \gamma(u) + v \gamma'(u)" />（<InlineMath math="v \neq 0" />、<InlineMath math="|\gamma'| = 1" />）を<b>接線曲面（tangent developable）</b>という。<InlineMath math="c' = \gamma' = w" /> なので行列式は <InlineMath math="0" /> であり、可展面である。</p>
            </ContentBox>
            <p className="leading-relaxed">実は、局所的にはこの3種類で尽きます。</p>

            <ContentBox type="theorem" title="Theorem 4.6-1 (可展面の分類)">
                <p>可展面で、ある区間全体で <InlineMath math="w' \neq 0" /> であるものは、錐面または接線曲面の一部である。<InlineMath math="w' = 0" /> の区間では柱面である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w' \neq 0" /> とする。<InlineMath math="\gamma(u) = c(u) + v_0(u) w(u)" /> で <InlineMath math="\langle \gamma', w' \rangle = 0" /> となるものを探す。<InlineMath math="\langle w, w' \rangle = 0" /> なので、条件は <InlineMath math="\langle c', w' \rangle + v_0 |w'|^2 = 0" /> となり、<InlineMath math="v_0 = -\langle c', w' \rangle / |w'|^2" /> と定まる。</p>
                <p>可展の条件より、<InlineMath math="\det(\gamma', w, w') = \det(c', w, w') = 0" /> である。<InlineMath math="w" /> と <InlineMath math="w'" /> は直交する <InlineMath math="0" /> でないベクトルなので、<InlineMath math="\gamma' = a w + b w'" /> と書ける。<InlineMath math="\langle \gamma', w' \rangle = 0" /> より <InlineMath math="b = 0" /> で、<InlineMath math="\gamma' = a w" /> となる。</p>
                <p><InlineMath math="a" /> が区間で恒等的に <InlineMath math="0" /> ならば <InlineMath math="\gamma" /> は定点で、すべての母線がその点を通るので錐面である。<InlineMath math="a \neq 0" /> の区間では、母線は <InlineMath math="\gamma" /> の接線なので接線曲面である。後半は定義から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この <InlineMath math="\gamma" /> を<b>くびれ線（締括線、line of striction）</b>といいます。</p>

            <ContentBox type="example" title="Example 4.6-4 (らせんの接線曲面)">
                <p>らせん <InlineMath math="\gamma(t) = (\cos t, \sin t, t)" /> の接線がつくる曲面は可展面である。らせん上は曲面の特異な縁（回帰稜）になり、そこでは正則でない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="紙で作れる曲面">
                <p>ガウスの驚異の定理により、平面を伸縮せずに曲げた曲面のガウス曲率は <InlineMath math="0" /> です。逆に可展面は、局所的に平面と等長です。金属板や紙を曲げるだけで作れる形はこの種類に限られるので、船体や衣服の設計で重要になります。平坦な曲面が全体として完備ならば、柱面になることも知られています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>線織面は直線の族でできる曲面で、<InlineMath math="K \leq 0" /> である。</li>
                    <li><InlineMath math="K = 0" /> の線織面を可展面という。</li>
                    <li>可展面は、局所的には柱面・錐面・接線曲面である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
