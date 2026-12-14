import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PoincareLemma() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">穴のない空間では、閉形式はすべて完全になります。証明の方法は、空間を1点に縮める変形に沿って形式を積分することです。この操作は、ホモトピーでコホモロジーが変わらないことも示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">コホモロジーは、図形を連続的に変形しても変わりません。この性質があれば、複雑な空間を、より単純な空間に置き換えて計算できます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ホモトピー作用素</h2>
            <p className="leading-relaxed"><InlineMath math="i_t : M \to M \times \mathbb{R}" /> を <InlineMath math="i_t(p) = (p,t)" /> とし、<InlineMath math="\partial_t" /> を <InlineMath math="\mathbb{R}" /> 方向のベクトル場とします。</p>

            <ContentBox type="lemma" title="Lemma 8.2-1 (ホモトピー公式)">
                <p><InlineMath math="k" />-形式 <InlineMath math="\omega \in \Omega^k(M \times \mathbb{R})" /> に対し</p>
                <BlockMath math="K\omega = \int_0^1i_t^*(\iota_{\partial_t}\omega)\,dt" />
                <p>と定めると、次が成り立つ。</p>
                <BlockMath math="i_1^*\omega - i_0^*\omega = d(K\omega) + K(d\omega)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\partial_t" /> のフローは平行移動 <InlineMath math="\tau_s(p,t) = (p, t+s)" /> で、<InlineMath math="i_t = \tau_t \circ i_0" /> である。よって <InlineMath math="\frac{d}{dt}i_t^*\omega = i_t^*(L_{\partial_t}\omega)" /> となる。カルタンの公式（Theorem 6.5-1）より</p>
                <BlockMath math="\frac{d}{dt}i_t^*\omega = d\,i_t^*(\iota_{\partial_t}\omega) + i_t^*(\iota_{\partial_t}d\omega)" />
                <p>である（<InlineMath math="d" /> と引き戻しは可換）。<InlineMath math="t" /> について <InlineMath math="0" /> から <InlineMath math="1" /> まで積分する。座標の係数は滑らかなので、<InlineMath math="t" /> の積分と <InlineMath math="d" /> は交換できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この公式から、ホモトピー不変性がただちに従います。</p>

            <ContentBox type="theorem" title="Theorem 8.2-1 (ホモトピー不変性)">
                <p>滑らかな <InlineMath math="H : M \times \mathbb{R} \to N" /> で <InlineMath math="F = H \circ i_0" />、<InlineMath math="G = H \circ i_1" /> とする（このとき <InlineMath math="F" /> と <InlineMath math="G" /> は<b>滑らかにホモトピック</b>であるという）。このとき <InlineMath math="F^* = G^* : H^k(N) \to H^k(M)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉形式 <InlineMath math="\omega" /> に対し、Lemma 8.2-1 を <InlineMath math="H^*\omega" /> に使う。<InlineMath math="d(H^*\omega) = 0" /> なので</p>
                <BlockMath math="G^*\omega - F^*\omega = d(KH^*\omega)" />
                <p>となり、右辺は完全形式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ホモトピーで結ばれる2つの写像は、コホモロジーに同じ作用を与えます。違いは完全形式なので、類をとると消えてしまうのです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ポアンカレの補題</h2>
            <p className="leading-relaxed">恒等写像が定値写像に滑らかにホモトピックな多様体を、<b>滑らかに可縮</b>であるといいます。</p>

            <ContentBox type="theorem" title="Theorem 8.2-2 (ポアンカレの補題)">
                <p>滑らかに可縮な多様体では、<InlineMath math="k \ge 1" /> の閉 <InlineMath math="k" />-形式はすべて完全である。すなわち <InlineMath math="H^k(M) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定値写像 <InlineMath math="c" /> は <InlineMath math="dc = 0" /> なので、<InlineMath math="k \ge 1" /> の形式の引き戻し <InlineMath math="c^*" /> は <InlineMath math="0" /> である。Theorem 8.2-1 より <InlineMath math="\mathrm{id}^* = c^* = 0" /> なので、<InlineMath math="H^k(M) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">可縮な領域の代表例を確かめます。</p>

            <ContentBox type="example" title="Example 8.2-1 (星形の領域)">
                <p><InlineMath math="U \subset \mathbb{R}^n" /> が原点について星形のとき、滑らかな <InlineMath math="\lambda : \mathbb{R} \to [0,1]" /> で <InlineMath math="\lambda(0) = 0" />、<InlineMath math="\lambda(1) = 1" /> のものを使うと、<InlineMath math="H(x,t) = \lambda(t)x" /> は定値写像と恒等写像を結ぶ。よって <InlineMath math="H^k(U) = 0" />（<InlineMath math="k \ge 1" />）である。とくに <InlineMath math="\mathbb{R}^n" /> で成り立つ。</p>
            </ContentBox>
            <p className="leading-relaxed">どの多様体も局所的には開球と微分同相なので、閉形式は局所的には完全です。コホモロジーは、局所的な原始形式を貼り合わせる際の大域的な障害を測っています。</p>

            <ContentBox type="corollary" title="Corollary 8.2-1 (ホモトピー同値な多様体)">
                <p>滑らかな <InlineMath math="F : M \to N" />、<InlineMath math="G : N \to M" /> があり、<InlineMath math="G \circ F" />、<InlineMath math="F \circ G" /> がそれぞれ恒等写像に滑らかにホモトピックならば、<InlineMath math="H^k(M) \cong H^k(N)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 8.2-1 と Proposition 8.1-2 より、<InlineMath math="F^* \circ G^* = (G \circ F)^* = \mathrm{id}" />、同様に <InlineMath math="G^* \circ F^* = \mathrm{id}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ポアンカレの補題は、ベクトル解析のポテンシャルの存在定理を含みます。穴のない領域では、回転が <InlineMath math="0" /> の場は勾配で書けます。</p>
            <p className="leading-relaxed">局所的に解けることは常に保証されます。問題は、局所的な解をつなげられるかどうかです。</p>
            <p className="leading-relaxed">この区別が、次節以降の計算の出発点になります。</p>

            <p className="leading-relaxed">この系で、コホモロジーを移せる例を挙げます。</p>

            <ContentBox type="example" title="Example 8.2-2 (直積と穴あき空間)">
                <p>射影 <InlineMath math="M \times \mathbb{R} \to M" /> と <InlineMath math="i_0" /> に Corollary 8.2-1 を使うと <InlineMath math="H^k(M \times \mathbb{R}) \cong H^k(M)" /> である。また <InlineMath math="\mathbb{R}^n \setminus \{0\}" /> は <InlineMath math="x \mapsto (x/|x|, \log|x|)" /> で <InlineMath math="S^{n-1} \times \mathbb{R}" /> と微分同相なので、<InlineMath math="S^{n-1}" /> と同じコホモロジーをもつ。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="連続なホモトピーとの関係">
                <p>連続なホモトピー同値でもコホモロジーは同型になります。それを示すには、連続写像を滑らかな写像で近似するホイットニーの近似定理が必要です。この定理は微分トポロジーで扱うので、本科目では滑らかなホモトピーに限って述べました。</p>
            </ContentBox>
            <p className="leading-relaxed">本節の結果で、可縮な空間の計算は完全に済みました。次節では、空間を分割して、部分の情報から全体を計算します。</p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>滑らかにホモトピックな写像は、コホモロジーに同じ写像を引き起こす（Theorem 8.2-1）。</li>
                    <li>滑らかに可縮な多様体では、1次以上の閉形式は完全である（Theorem 8.2-2）。</li>
                    <li>ホモトピー同値な多様体のコホモロジーは同型である（Corollary 8.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
