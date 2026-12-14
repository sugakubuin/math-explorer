import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DifferentialsAndCanonicalDivisor() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">リーマン面の上では、関数の導関数や留数は座標の取り方に依存します。座標によらない形にするには、<InlineMath math="dz" /> も含めて考えます。本節で導入する微分形式は、リーマン＝ロッホの定理の補正項を担います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">関数の導関数は、座標を取り替えると変化の割合が変わってしまいます。一方、積分するときの形 <InlineMath math="h(z)\,dz" /> は、座標の変換と整合します。この対象を面の上で考えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">有理型1形式と留数</h2>

            <ContentBox type="definition" title="Definition 9.3-1 (有理型1形式)">
                <p>各チャート <InlineMath math="z" /> に有理型関数 <InlineMath math="h" /> が与えられ、別のチャート <InlineMath math="w" /> の関数 <InlineMath math="k" /> との間で</p>
                <BlockMath math="h(z)\,dz = k(w)\,dw, \quad h(z) = k(w(z))\,\frac{dw}{dz}" />
                <p>が成り立つとき、これを<b>有理型1形式（meromorphic 1-form）</b>、または有理型微分という。すべての <InlineMath math="h" /> が正則なら<b>正則1形式</b>といい、その空間を <InlineMath math="\Omega(X)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 9.3-1 (球面の <InlineMath math="dz" />)</span>}>
                <p><InlineMath math="\hat{\mathbb{C}}" /> の <InlineMath math="dz" /> は、<InlineMath math="\infty" /> の座標 <InlineMath math="\zeta = 1/z" /> では <InlineMath math="dz = -d\zeta/\zeta^2" /> となる。したがって <InlineMath math="\infty" /> に2位の極をもつ。有理型関数 <InlineMath math="f" /> の微分 <InlineMath math="df = f'\,dz" /> も有理型1形式である。</p>
            </ContentBox>
            <p className="leading-relaxed">位数 <InlineMath math="\mathrm{ord}_p\omega" /> は <InlineMath math="h" /> の位数で定めます。座標変換の因子は零でないので、これはチャートによりません。留数 <InlineMath math="\mathrm{res}_p\omega" /> は <InlineMath math="h" /> の <InlineMath math="z^{-1}" /> の係数です。</p>

            <ContentBox type="theorem" title="Theorem 9.3-1 (留数定理)">
                <p>コンパクトリーマン面上の有理型1形式 <InlineMath math="\omega" /> に対して次が成り立つ。</p>
                <BlockMath math="\sum_{p \in X}\mathrm{res}_p\,\omega = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="\mathrm{res}_p\omega = \frac{1}{2\pi i}\oint\omega" />（<InlineMath math="p" /> を正の向きに回る小さな閉曲線）である。線積分は座標によらないので、留数も座標によらない。次に <InlineMath math="X" /> の三角形分割を、各三角形が1つのチャートに含まれ、極が三角形の内部にあるようにとる。各三角形 <InlineMath math="T" /> で留数定理より</p>
                <BlockMath math="\oint_{\partial T}\omega = 2\pi i\sum_{p \in T}\mathrm{res}_p\,\omega" />
                <p>である。すべての <InlineMath math="T" /> について足すと、各辺は逆向きに2回現れて打ち消すので、左辺の和は <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理を <InlineMath math="\omega = df/f" /> に適用すると、零点と極の個数が等しいことが再び得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">留数定理が成り立つことがわかりました。次に、形式の零点と極の情報を除数として記録し、面の位相との関係を調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">標準除数</h2>

            <ContentBox type="definition" title="Definition 9.3-2 (標準除数)">
                <p><InlineMath math="0" /> でない有理型1形式 <InlineMath math="\omega" /> の除数</p>
                <BlockMath math="(\omega) = \sum_{p \in X}(\mathrm{ord}_p\,\omega)\,p" />
                <p>を<b>標準除数（canonical divisor）</b>といい、<InlineMath math="K" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.3-2 (球面とトーラス)">
                <p><InlineMath math="\hat{\mathbb{C}}" /> では <InlineMath math="(dz) = -2\cdot[\infty]" /> で、次数 <InlineMath math="-2" /> である。<InlineMath math="\mathbb{C}/\Lambda" /> では <InlineMath math="dz" /> が平行移動で不変なので大域的に定まり、零点も極もないから <InlineMath math="(dz) = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\omega_1, \omega_2" /> がともに <InlineMath math="0" /> でなければ、比 <InlineMath math="\omega_1/\omega_2" /> は有理型関数です。したがって標準除数は線形同値の違いを除いて一意に定まります。ただし、これには <InlineMath math="0" /> でない有理型1形式が少なくとも1つ必要です。その保証が次の存在定理です。</p>

            <ContentBox type="theorem" title="Theorem 9.3-2 (有理型関数の存在)">
                <p>コンパクトリーマン面には、定数でない有理型関数が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。点 <InlineMath math="p" /> と局所座標 <InlineMath math="z" /> をとる。<InlineMath math="p" /> の外で調和で、<InlineMath math="p" /> の近くでは <InlineMath math="\mathrm{Re}(1/z)" /> との差が調和となる関数 <InlineMath math="u" /> が、ディリクレの原理（またはホッジ理論）によって構成できる。<InlineMath math="u" /> の局所的な正則化 <InlineMath math="\omega_p = 2\,\partial u" /> は大域的な有理型1形式で、<InlineMath math="p" /> にだけ2位の極をもつ。別の点 <InlineMath math="q" /> でも同様に <InlineMath math="\omega_q" /> を作る。比 <InlineMath math="f = \omega_p/\omega_q" /> は有理型関数である。<InlineMath math="f" /> が定数なら <InlineMath math="\omega_p" /> と <InlineMath math="\omega_q" /> の極の位置が一致することになるので、<InlineMath math="f" /> は定数でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">とくに <InlineMath math="df" /> は <InlineMath math="0" /> でない有理型1形式なので、標準除数が定まります。その次数は種数だけで決まります。</p>

            <ContentBox type="theorem" title="Theorem 9.3-3 (標準除数の次数)">
                <p>種数 <InlineMath math="g" /> のコンパクトリーマン面の標準除数について次が成り立つ。</p>
                <BlockMath math="\deg K = 2g - 2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 9.3-2 の <InlineMath math="f \in \mathcal{M}(X)" /> を次数 <InlineMath math="n" /> の写像 <InlineMath math="f : X \to \hat{\mathbb{C}}" /> とみなし、<InlineMath math="\omega = df" />、すなわち球面の <InlineMath math="dz" /> の引き戻しを考える。局所的に <InlineMath math="w = z^e" /> の形（Theorem 3.5-1）で <InlineMath math="w^m dw" /> を引き戻すと <InlineMath math="e\,z^{e(m+1) - 1}dz" /> なので</p>
                <BlockMath math="\mathrm{ord}_p\,\omega = e_p(m_p + 1) - 1" />
                <p>である。ここで <InlineMath math="m_p" /> は <InlineMath math="f(p)" /> での <InlineMath math="dz" /> の位数で、<InlineMath math="\infty" /> で <InlineMath math="-2" />、他で <InlineMath math="0" /> である。<InlineMath math="p" /> について足すと、Theorem 3.5-2 より <InlineMath math="\displaystyle \deg(\omega) = n\sum_qm_q + R_f = -2n + R_f" /> となる。Theorem 3.5-3 より右辺は <InlineMath math="2g - 2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">標準除数の次数が種数で決まることは、解析と位相を結ぶ最初の関係です。極をもたない形式に限った空間の大きさも、種数で決まります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">正則1形式の空間</h2>
            <p className="leading-relaxed">正則1形式の空間は、<InlineMath math="L(K)" /> と同じものです。</p>

            <ContentBox type="proposition" title="Proposition 9.3-1 (正則形式と標準除数)">
                <p><InlineMath math="K = (\omega_0)" /> とすると、<InlineMath math="f \mapsto f\omega_0" /> は同型 <InlineMath math="L(K) \cong \Omega(X)" /> を与える。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f\omega_0" /> が正則であることは <InlineMath math="(f) + (\omega_0) \ge 0" />、すなわち <InlineMath math="f \in L(K)" /> と同値である。任意の正則形式 <InlineMath math="\omega" /> は <InlineMath math="f = \omega/\omega_0" /> により <InlineMath math="f\omega_0" /> と書ける。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次元の上限は、調和関数の理論から得られます。</p>

            <ContentBox type="theorem" title="Theorem 9.3-4 (正則形式の次元の上限)">
                <p>種数 <InlineMath math="g" /> のコンパクトリーマン面について次が成り立つ。</p>
                <BlockMath math="\dim_{\mathbb{C}}\Omega(X) \le g" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\pi_1(X)" /> の可換化は <InlineMath math="\mathbb{Z}^{2g}" /> で、閉曲線 <InlineMath math="\gamma_1, \ldots, \gamma_{2g}" /> が生成する。実線形写像</p>
                <BlockMath math="\Omega(X) \to \mathbb{R}^{2g}, \quad \omega \mapsto \left(\mathrm{Re}\int_{\gamma_j}\omega\right)_j" />
                <p>を考える。核の元 <InlineMath math="\omega" /> に対し、<InlineMath math="\displaystyle u(p) = \mathrm{Re}\int_{p_0}^p\omega" /> は道によらず定まる。<InlineMath math="u" /> は調和でコンパクト面上にあるから、最大値原理より定数である。<InlineMath math="du = \mathrm{Re}\,\omega = 0" /> より <InlineMath math="\omega = 0" /> である。単射なので <InlineMath math="2\dim_{\mathbb{C}}\Omega(X) \le 2g" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">実は等号が成り立ちます。その証明は次節の Theorem 9.4-2 で扱います。</p>

            <ContentBox type="example" title="Example 9.3-3 (超楕円曲線の正則形式)">
                <p><InlineMath math="\displaystyle w^2 = \prod_{j=1}^{2g+2}(z - a_j)" /> の面で</p>
                <BlockMath math="\omega_k = \frac{z^k\,dz}{w} \quad (k = 0, \ldots, g-1)" />
                <p>は正則である。分岐点では <InlineMath math="w" /> が座標で <InlineMath math="dz" /> は <InlineMath math="w" /> の1位の零点をもち、無限遠では <InlineMath math="\omega_k" /> の位数は <InlineMath math="g - 1 - k \ge 0" /> となる。1次独立なので <InlineMath math="\dim\Omega(X) = g" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ホッジ分解">
                <p>等式 <InlineMath math="\dim\Omega(X) = g" /> は、1次のコホモロジー <InlineMath math="H^1(X, \mathbb{C})" />（次元 <InlineMath math="2g" />）が、正則形式とその複素共役に半分ずつ分解することを意味します。これはホッジ分解の最も簡単な場合です。位相的な量である穴の数が、正則な対象の次元として現れます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有理型1形式の留数の総和は <InlineMath math="0" /> である（Theorem 9.3-1）。</li>
                    <li>定数でない有理型関数が存在し、標準除数の次数は <InlineMath math="2g - 2" /> である（Theorem 9.3-2、Theorem 9.3-3）。</li>
                    <li>正則1形式の空間は <InlineMath math="L(K)" /> に同型で、次元は <InlineMath math="g" /> 以下である（Proposition 9.3-1、Theorem 9.3-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
