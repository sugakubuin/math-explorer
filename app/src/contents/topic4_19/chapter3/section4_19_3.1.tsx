import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4198 } from '../figures/Figures';

export default function BrownianConstruction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">水に浮かぶ花粉から出た微粒子は、水分子の衝突を受けて不規則に動き続けます。この現象は植物学者ブラウンが観察し、後にアインシュタインが確率論的な説明を与え、ウィーナーが数学的に厳密な対象として構成しました。</p>

            <p className="leading-relaxed">求められる性質は4つです。原点から出発し、重ならない時間帯の変位が互いに独立で、変位は経過時間を分散とする正規分布に従い、道が連続であることです。どれも自然な要請ですが、これらをすべて満たす過程が本当に存在するかは、自明ではありません。この節で定義を述べ、具体的な構成によって存在を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義</h2>

            <p className="leading-relaxed">4つの性質をそのまま定義にします。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (ブラウン運動)">
                <p>次の条件を満たす実数値過程 <InlineMath math="(B_t)_{t \geq 0}" /> を、<b>ブラウン運動</b>（Brownian motion）または<b>ウィーナー過程</b>（Wiener process）という。</p>
                <p className="mt-2">(1) <InlineMath math="B_0 = 0" /> で、道は連続である。</p>
                <p className="mt-2">(2) <InlineMath math="0 = t_0 < t_1 < \cdots < t_n" /> に対して、増分 <InlineMath math="B_{t_k} - B_{t_{k-1}}" /> は独立である。</p>
                <p className="mt-2">(3) <InlineMath math="s < t" /> に対して、<InlineMath math="B_t - B_s" /> は正規分布 <InlineMath math="N(0, t - s)" /> に従う。</p>
                <p className="mt-2">さらに、フィルトレーション <InlineMath math="(\mathcal{F}_t)" /> に適合し、<InlineMath math="B_t - B_s" /> が <InlineMath math="\mathcal{F}_s" /> と独立であるとき、<InlineMath math="(\mathcal{F}_t)" /> ブラウン運動という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (2つの時刻の値)">
                <p><InlineMath math="s < t" /> のとき <InlineMath math="\mathrm{Cov}(B_s, B_t) = E[B_s^2] + E[B_s (B_t - B_s)] = s" /> である。たとえば <InlineMath math="\mathrm{Var}(B_1 + B_2) = 1 + 2 + 2 \cdot 1 = 5" /> となる。独立な2つの変数の和の分散 <InlineMath math="3" /> より大きいのは、<InlineMath math="B_1" /> と <InlineMath math="B_2" /> が正の相関をもつためである。</p>
            </ContentBox>

            <p className="leading-relaxed">定義の (2) と (3) は有限次元分布を定めており、(1) の道の連続性は別の条件です。§1.3 の修正定理を使えば存在はすぐに示せますが、ここでは道の形が目に見える構成を与えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">レヴィの構成</h2>

            <p className="leading-relaxed">時刻 <InlineMath math="0" /> と <InlineMath math="1" /> の値を先に決め、中点の値を追加し、さらにその中点を追加する、という手順を繰り返します。両端が分かっているとき、中点の値は、両端の平均に独立な正規変数の揺らぎを加えたものになります。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (ブラウン運動の存在)">
                <p>ブラウン運動は存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>独立な標準正規変数 <InlineMath math="Z_0" /> と <InlineMath math="Z_{n,k}" /> をとる。存在は Corollary 1.2-1 による。まず <InlineMath math="[0,1]" /> 上に構成する。<InlineMath math="W_0(t) = t Z_0" /> とする。<InlineMath math="W_{n+1}" /> は、<InlineMath math="2^{-n}" /> の整数倍の点では <InlineMath math="W_n" /> と一致し、区間 <InlineMath math="[k 2^{-n}, (k+1) 2^{-n}]" /> の中点では、両端の値の平均に <InlineMath math="2^{-(n+2)/2} Z_{n,k}" /> を加えた値をとる折れ線とする。</p>
                <p className="mt-2"><InlineMath math="W_n" /> の段階 <InlineMath math="n" /> の区間の増分が独立な <InlineMath math="N(0, 2^{-n})" /> であると仮定する。増分 <InlineMath math="\Delta" /> は、中点を加えると <InlineMath math="\Delta/2 \pm 2^{-(n+2)/2} Z" /> の2つに分かれる。分散はそれぞれ <InlineMath math="2^{-n-1}" /> で、2つの共分散は <InlineMath math="2^{-n-2} - 2^{-n-2} = 0" /> である。正規ベクトルの無相関な成分は独立だから、段階 <InlineMath math="n+1" /> でも同じ性質が成り立つ。</p>
                <p className="mt-2"><InlineMath math="W_{n+1} - W_n" /> の上限は <InlineMath math="\displaystyle 2^{-(n+2)/2} \max_k |Z_{n,k}|" /> である。<InlineMath math="P(|Z| > a) \leq e^{-a^2/2}" /> より、最大値が <InlineMath math="2 \sqrt{n+1}" /> を超える確率は <InlineMath math="2^n e^{-2(n+1)}" /> 以下で、和は有限である。ボレル・カンテリの補題より、確率 <InlineMath math="1" /> で <InlineMath math="W_n" /> は一様収束し、極限 <InlineMath math="W" /> は連続になる。例外の事象では <InlineMath math="W = 0" /> とする。</p>
                <p className="mt-2">2進点では値が途中の段階で確定するので、2進点の増分は独立な正規変数である。一般の時刻は2進点で近似し、道の連続性から特性関数の極限をとると、同じ性質が成り立つ。</p>
                <p className="mt-2">最後に、独立な写し <InlineMath math="W^{(1)}, W^{(2)}, \ldots" /> をつくり、<InlineMath math="[m, m+1]" /> では直前の終点の値に <InlineMath math="W^{(m+1)}(t - m)" /> を加えてつなぐと、<InlineMath math="[0, \infty)" /> 上のブラウン運動になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>レヴィの構成。中点の値を次々に加えて折れ線を細かくしていく。</>}>
                <Fig4198 />
            </Figure>

            <p className="leading-relaxed">この構成は、道を計算機で描く方法でもあります。段階を進めるごとに、より細かい揺らぎが加わり、その大きさは <InlineMath math="2^{-n/2}" /> の割合で小さくなります。</p>

            <ContentBox type="example" title="Example 3.1-2 (中点の条件付き分布)">
                <p><InlineMath math="B_0 = 0" />、<InlineMath math="B_1 = 2" /> と分かったとき、中点の値は平均 <InlineMath math="1" />、分散 <InlineMath math="1/4" /> の正規分布になる。構成の式 <InlineMath math="(0 + 2)/2 + Z/2" /> に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">両端を固定したブラウン運動は<b>ブラウン橋</b>と呼ばれ、第4章の確率微分方程式の例として再び現れます。</p>

            <ContentBox type="remark" title="分布の一意性">
                <p>ブラウン運動の有限次元分布は定義で決まっているので、どの方法で構成しても分布は同じです。連続関数の空間の上のこの分布を、<b>ウィーナー測度</b>といいます。拡張定理と連続性定理を組み合わせる構成も、同じ測度を与えます。</p>
            </ContentBox>

            <p className="leading-relaxed">ここで構成した過程が、以後の章の主役になります。次の節では、定義から導かれる性質を順に調べます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ブラウン運動は、独立で正規分布に従う増分と、連続な道をもつ。</li>
                    <li>レヴィの構成は、中点の値を順に加えた折れ線の一様極限である。</li>
                    <li>分布は構成方法によらず、ウィーナー測度と呼ばれる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
