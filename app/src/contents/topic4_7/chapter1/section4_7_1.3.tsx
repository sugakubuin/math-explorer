import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_3_2 } from '../figures/Figures';

export default function PullbackMetricAndIsometries() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">2つのリーマン多様体が「同じ形」であるとは、一方から他方への写像が長さを保つことです。本節では、写像によって計量を引き戻す操作を定義し、それを使って等長写像と局所等長写像を導入します。リーマン幾何学は、等長写像で不変な量を調べる学問ともいえます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">引き戻し計量</h2>
            <p className="leading-relaxed">写像 <InlineMath math="f : M \to N" /> で、<InlineMath math="N" /> の計量を <InlineMath math="M" /> に持ち帰ります。接ベクトルを <InlineMath math="f" /> で送ってから、<InlineMath math="N" /> で内積をとればよいのです。Example 1.1-3 の球面の計量は、包含写像による引き戻しの例でした。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (引き戻し計量)">
                <p>はめ込み <InlineMath math="f : M \to N" />（各点で <InlineMath math="df_p" /> が単射）と、<InlineMath math="N" /> のリーマン計量 <InlineMath math="h" /> に対し、次で定まる <InlineMath math="M" /> 上の <InlineMath math="(0,2)" /> テンソル場 <InlineMath math="f^*h" /> を<b>引き戻し計量（pullback metric）</b>、または<b>誘導計量（induced metric）</b>という。</p>
                <BlockMath math="(f^*h)_p(v,w) = h_{f(p)}(df_p\,v,\ df_p\,w)" />
                <p>局所座標では <InlineMath math="\displaystyle (f^*h)_{ij} = \sum_{k,l} h_{kl}(f)\,\dfrac{\partial f^k}{\partial x^i}\dfrac{\partial f^l}{\partial x^j}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (極座標)">
                <p><InlineMath math="f : (0,\infty)\times\mathbb{R} \to \mathbb{R}^2" />、<InlineMath math="f(r,\theta) = (r\cos\theta, r\sin\theta)" /> は、ヤコビ行列式が <InlineMath math="r \ne 0" /> のはめ込みである。<InlineMath math="df(\partial_r) = (\cos\theta,\sin\theta)" />、<InlineMath math="df(\partial_\theta) = (-r\sin\theta, r\cos\theta)" /> の内積を計算すると、<InlineMath math="g_{rr} = 1" />、<InlineMath math="g_{r\theta} = 0" />、<InlineMath math="g_{\theta\theta} = r^2" /> である。よって標準計量の引き戻しは次のようになる。</p>
                <BlockMath math="f^*g_{\mathrm{std}} = dr^2 + r^2d\theta^2" />
            </ContentBox>
            <p className="leading-relaxed">引き戻しが、再び計量を与えることを確認します。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (引き戻しの性質)">
                <p><InlineMath math="f^*h" /> は <InlineMath math="M" /> 上のリーマン計量である。また、はめ込み <InlineMath math="k : L \to M" /> に対し <InlineMath math="(f\circ k)^*h = k^*(f^*h)" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>成分の公式より <InlineMath math="f^*h" /> は滑らかで対称である。<InlineMath math="v \ne 0" /> のとき、<InlineMath math="df_p v \ne 0" />（<InlineMath math="df_p" /> は単射）なので <InlineMath math="(f^*h)(v,v) = h(df_pv,df_pv) > 0" /> である。合成については、連鎖律 <InlineMath math="d(f\circ k) = df\circ dk" /> より <InlineMath math="(f\circ k)^*h(u,u') = h(df\,dk\,u, df\,dk\,u') = (f^*h)(dk\,u, dk\,u')" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">等長写像と局所等長写像</h2>
            <p className="leading-relaxed">引き戻した計量がもとの計量と一致する写像が、長さを変えない写像です。微分同相のとき、2つの空間は計量まで込めて同じものとみなせます。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (等長写像・局所等長写像)">
                <p>リーマン多様体の間の局所微分同相 <InlineMath math="f : (M,g) \to (N,h)" /> が <InlineMath math="f^*h = g" /> を満たすとき、<b>局所等長写像（local isometry）</b>という。さらに <InlineMath math="f" /> が微分同相なら、<b>等長写像（isometry）</b>という。等長写像で結ばれる <InlineMath math="(M,g)" /> と <InlineMath math="(N,h)" /> は<b>等長（isometric）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-2 (円柱の展開)">
                <p>円柱 <InlineMath math="C = \{x^2+y^2 = 1\} \subset \mathbb{R}^3" /> に誘導計量を与え、平面 <InlineMath math="\mathbb{R}^2" /> に標準計量を与える。</p>
                <BlockMath math="f(s,t) = (\cos s, \sin s, t)" />
                <p>の微分は <InlineMath math="df(\partial_s) = (-\sin s,\cos s,0)" />、<InlineMath math="df(\partial_t) = (0,0,1)" /> で、これらは正規直交である。よって <InlineMath math="f^*g_C = ds^2 + dt^2" /> となり、<InlineMath math="f" /> は局所等長写像である。<InlineMath math="f(s+2\pi,t) = f(s,t)" /> なので、<InlineMath math="f" /> は単射でなく、等長写像ではない。紙を円柱に丸めても、紙の上で測った長さは変わらないことに対応する。</p>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<>円柱の展開。</>}>
                <Fig1_3_2 />
            </Figure>
            <p className="leading-relaxed">局所等長写像は、曲線の長さを保ちます。等長写像は、距離も保ちます。</p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (長さと距離の保存)">
                <p>局所等長写像 <InlineMath math="f : (M,g) \to (N,h)" /> と曲線 <InlineMath math="c" /> に対し、<InlineMath math="L_h(f\circ c) = L_g(c)" /> である。等長写像ならば、さらに <InlineMath math="d_h(f(p),f(q)) = d_g(p,q)" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(f\circ c)' = df(c')" /> であり、<InlineMath math="h(df\,c',df\,c') = g(c',c')" /> なので、速さが等しい。よって長さが等しい。<InlineMath math="f" /> が等長写像のとき、<InlineMath math="p" /> と <InlineMath math="q" /> を結ぶ曲線 <InlineMath math="c" /> と、<InlineMath math="f(p)" /> と <InlineMath math="f(q)" /> を結ぶ曲線は、<InlineMath math="f" /> と <InlineMath math="f^{-1}" />（これも等長写像）で一対一に対応し、長さが保たれる。したがって下限も等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">双曲空間の2つのモデルが同じ空間であることを、等長写像で確かめます。Example 1.1-6 で予告した事実です。</p>

            <ContentBox type="example" title="Example 1.3-3 (ケーリー変換)">
                <p>複素数 <InlineMath math="z = x+iy" /> を平面の点とみなし、<InlineMath math="f(z) = (z-i)/(z+i)" /> とおく。<InlineMath math="|f(z)| < 1" /> は <InlineMath math="|z-i| < |z+i|" />、すなわち <InlineMath math="y > 0" /> と同値である。逆写像 <InlineMath math="w \mapsto i(1+w)/(1-w)" /> も正則なので、<InlineMath math="f" /> は上半平面 <InlineMath math="\mathbb{H}^2" /> から単位円板 <InlineMath math="B^2" /> への微分同相である。</p>
                <p><InlineMath math="df" /> は接ベクトルを <InlineMath math="f'(z) = 2i/(z+i)^2" /> 倍するので、<InlineMath math="|f'(z)| = 2/|z+i|^2" /> である。また <InlineMath math="|z+i|^2 - |z-i|^2 = 4y" /> より <InlineMath math="1-|f(z)|^2 = 4y/|z+i|^2" /> である。ポアンカレ円板の計量 <InlineMath math="g_B = 4|dw|^2/(1-|w|^2)^2" /> の引き戻しは、<InlineMath math="v" /> に対して次の値をとる。</p>
                <BlockMath math="\begin{aligned} (f^*g_B)(v,v) &= \frac{4\,|f'(z)|^2|v|^2}{(1-|f(z)|^2)^2} \\ &= \frac{4\cdot 4|z+i|^{-4}|v|^2}{16y^2|z+i|^{-4}} = \frac{|v|^2}{y^2} \end{aligned}" />
                <p>これは上半平面の計量 <InlineMath math="g_{\mathbb{H}}(v,v)" /> に等しい。よって <InlineMath math="f" /> は等長写像で、2つのモデルは同じリーマン多様体である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">等長変換群</h2>
            <p className="leading-relaxed">自分自身への等長写像は、空間の対称性を表します。それらの全体は群をなします。</p>

            <ContentBox type="definition" title="Definition 1.3-3 (等長変換群)">
                <p>リーマン多様体 <InlineMath math="(M,g)" /> から自身への等長写像全体の集合を、合成を積として<b>等長変換群（isometry group）</b>といい、<InlineMath math="\mathrm{Isom}(M,g)" /> と書く。</p>
            </ContentBox>
            <p className="leading-relaxed">合成と逆写像が等長写像になることは、Proposition 1.3-1 の <InlineMath math="(f\circ k)^*g = k^*f^*g = g" /> と、<InlineMath math="f^*g = g" /> に <InlineMath math="(f^{-1})^*" /> を適用すればわかります。基本例を3つ挙げます。</p>

            <ContentBox type="example" title="Example 1.3-4 (ユークリッド空間)">
                <p><InlineMath math="A \in O(n)" />、<InlineMath math="b \in \mathbb{R}^n" /> に対し、<InlineMath math="f(x) = Ax + b" /> は微分が <InlineMath math="A" /> で、<InlineMath math="\langle Av,Aw\rangle = \langle v,w\rangle" /> を満たす。よって <InlineMath math="\mathrm{Isom}(\mathbb{R}^n)" /> の元である。これらで等長変換がすべて尽くされることは、§3.3 で示す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-5 (球面)">
                <p><InlineMath math="A \in O(n+1)" /> は <InlineMath math="S^n" /> を <InlineMath math="S^n" /> に写す微分同相で、逆写像は <InlineMath math="A^{-1}" /> である。<InlineMath math="p \in S^n" /> での微分は <InlineMath math="A|_{p^\perp} : p^\perp \to (Ap)^\perp" /> で、内積を保つ。よって <InlineMath math="O(n+1) \subset \mathrm{Isom}(S^n)" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">双曲平面の等長変換は、複素関数の一次分数変換として書けます。</p>

            <ContentBox type="proposition" title="Proposition 1.3-3 (双曲平面の等長変換)">
                <p>実数 <InlineMath math="a,b,c,d" />（<InlineMath math="ad-bc = 1" />）に対し、次は上半平面 <InlineMath math="\mathbb{H}^2" /> の等長変換である。</p>
                <BlockMath math="f(z) = \frac{az+b}{cz+d}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(az+b)(c\bar z+d)" /> の虚部は <InlineMath math="(ad-bc)\,\mathrm{Im}\,z" /> なので</p>
                <BlockMath math="\mathrm{Im}\,f(z) = \frac{\mathrm{Im}\,z}{|cz+d|^2}" />
                <p>である。<InlineMath math="\mathrm{Im}\,z > 0" /> のとき <InlineMath math="cz+d \ne 0" /> なので、<InlineMath math="f" /> は <InlineMath math="\mathbb{H}^2" /> を <InlineMath math="\mathbb{H}^2" /> に写す。逆写像は係数を <InlineMath math="(d,-b,-c,a)" /> にしたもので、同じ形である。<InlineMath math="f'(z) = (cz+d)^{-2}" /> より <InlineMath math="df" /> は <InlineMath math="(cz+d)^{-2}" /> 倍なので、</p>
                <BlockMath math="\begin{aligned} \frac{|f'(z)|^2|v|^2}{(\mathrm{Im}\,f(z))^2} &= \frac{|cz+d|^{-4}|v|^2}{|cz+d|^{-4}y^2} \\ &= \frac{|v|^2}{y^2} \end{aligned}" />
                <p>が成り立ち、<InlineMath math="f^*g = g" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、上半平面の対称性を見ます。</p>

            <ContentBox type="example" title="Example 1.3-6 (上半平面の対称性)">
                <p>平行移動 <InlineMath math="z \mapsto z + b" />、拡大 <InlineMath math="z \mapsto \lambda z" />（<InlineMath math="\lambda > 0" />）、反転 <InlineMath math="z \mapsto -1/z" /> は、それぞれ <InlineMath math="(a,b,c,d) = (1,b,0,1)" />、<InlineMath math="(\sqrt\lambda,0,0,1/\sqrt\lambda)" />、<InlineMath math="(0,-1,1,0)" /> の場合である。任意の点 <InlineMath math="(x,y)" /> は、<InlineMath math="z \mapsto (z-x)/y" /> によって点 <InlineMath math="i = (0,1)" /> に移る。したがって <InlineMath math="\mathbb{H}^2" /> のどの2点も等長変換で移り合い、空間はどの点から見ても同じ姿をしている。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、地図の歪みと等長写像の関係に触れておきます。</p>

            <ContentBox type="remark" title="地図の歪み">
                <p>平面から球面の一部への等長写像は存在しません。実際、等長写像で保たれる量にガウス曲率があり（3-14 微分幾何I の Corollary 5.3-2）、球面は曲率が <InlineMath math="1" />、平面は <InlineMath math="0" /> です。地図に歪みが避けられないのは、このためです。一方、Example 1.3-2 の円柱は、曲率が平面と同じなので、等長に展開できます。また等長変換群は、一般にリー群をなし、次元は <InlineMath math="n(n+1)/2" /> 以下であることが知られています（マイヤーズ＝スティーンロッドの定理）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>はめ込みによる引き戻し <InlineMath math="f^*h" /> は、再びリーマン計量である（Definition 1.3-1、Proposition 1.3-1）。</li>
                    <li>局所等長写像は曲線の長さを、等長写像は距離を保つ（Proposition 1.3-2）。</li>
                    <li>上半平面と単位円板は、ケーリー変換で等長である（Example 1.3-3）。</li>
                    <li>等長変換群は、ユークリッド空間では <InlineMath math="O(n)" /> と平行移動を、球面では <InlineMath math="O(n+1)" /> を含み、<InlineMath math="\mathbb{H}^2" /> では実の一次分数変換を含む（Example 1.3-4、Example 1.3-5、Proposition 1.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
