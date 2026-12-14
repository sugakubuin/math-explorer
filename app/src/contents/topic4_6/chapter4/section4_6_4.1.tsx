import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function VectorBundles() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">接空間は、点ごとに1つずつあるベクトル空間です。これを点に沿って滑らかに束ねた対象を考えると、接ベクトル、余接ベクトル、テンソルをすべて同じ枠組みで扱えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">接空間は点ごとに別々の空間なので、異なる点の接ベクトルを直接比べることはできません。それでも、近くの点の接ベクトルは連続的に変わると言いたい場面があります。ベクトル束はこれを可能にします。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ベクトル束の定義</h2>

            <ContentBox type="definition" title="Definition 4.1-1 (ベクトル束)">
                <p>滑らかな全射 <InlineMath math="\pi : E \to M" /> で、各ファイバー <InlineMath math="E_p = \pi^{-1}(p)" /> が <InlineMath math="k" /> 次元実ベクトル空間であり、次を満たすものを階数 <InlineMath math="k" /> の<b>ベクトル束（vector bundle）</b>という。<InlineMath math="M" /> の各点に開近傍 <InlineMath math="U" /> と微分同相写像</p>
                <BlockMath math="\Phi : \pi^{-1}(U) \to U \times \mathbb{R}^k" />
                <p>があって、各 <InlineMath math="E_p" /> を <InlineMath math="\{p\} \times \mathbb{R}^k" /> に線形同型に移す。<InlineMath math="\Phi" /> を<b>局所自明化（local trivialization）</b>という。<InlineMath math="E" /> を全空間、<InlineMath math="M" /> を底空間という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (自明束とメビウス束)">
                <p><InlineMath math="M \times \mathbb{R}^k" /> は<b>自明束（trivial bundle）</b>である。また <InlineMath math="\mathbb{R}^2" /> で <InlineMath math="(\theta, v)" /> と <InlineMath math="(\theta + 2\pi, -v)" /> を同一視した空間は、<InlineMath math="\theta" /> を角とする円周上の階数 <InlineMath math="1" /> のベクトル束になる。これを<b>メビウス束</b>という。1周すると向きが反転する帯である。</p>
            </ContentBox>
            <p className="leading-relaxed">2つの局所自明化の食い違いは、各点の可逆行列で表されます。</p>

            <ContentBox type="definition" title="Definition 4.1-2 (変換関数)">
                <p>局所自明化 <InlineMath math="\Phi_\alpha" />、<InlineMath math="\Phi_\beta" /> の重なりで</p>
                <BlockMath math="\Phi_\alpha \circ \Phi_\beta^{-1}(p, v) = (p,\ g_{\alpha\beta}(p)v)" />
                <p>となる滑らかな <InlineMath math="g_{\alpha\beta} : U_\alpha \cap U_\beta \to GL(k,\mathbb{R})" /> を<b>変換関数（transition function）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (メビウス束の変換関数)">
                <p>円周を2つの開弧 <InlineMath math="U_1" />、<InlineMath math="U_2" /> で覆うと、重なりは2つの弧になる。メビウス束では、一方の弧で <InlineMath math="g_{12} = 1" />、他方の弧で <InlineMath math="g_{12} = -1" /> にとれる。</p>
            </ContentBox>
            <p className="leading-relaxed">変換関数は、定義から次の<b>コサイクル条件</b>を満たします。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (コサイクル条件)">
                <p>3つの自明化の重なりで <InlineMath math="g_{\alpha\beta}g_{\beta\gamma} = g_{\alpha\gamma}" /> が成り立ち、<InlineMath math="g_{\alpha\alpha}" /> は単位行列である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Phi_\alpha\Phi_\gamma^{-1} = (\Phi_\alpha\Phi_\beta^{-1})(\Phi_\beta\Phi_\gamma^{-1})" /> の第2成分を比べる。<InlineMath math="\Phi_\alpha\Phi_\alpha^{-1}" /> は恒等写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">逆に、コサイクル条件を満たす行列値関数があれば、ベクトル束を貼り合わせて作れます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (束の構成定理)">
                <p>各点 <InlineMath math="p" /> に <InlineMath math="k" /> 次元ベクトル空間 <InlineMath math="E_p" /> があり、<InlineMath math="M" /> の開被覆 <InlineMath math="U_\alpha" /> の上で線形同型 <InlineMath math="\Phi_{\alpha,p} : E_p \to \mathbb{R}^k" /> が与えられているとする。<InlineMath math="g_{\alpha\beta}(p) = \Phi_{\alpha,p}\Phi_{\beta,p}^{-1}" /> が <InlineMath math="p" /> について滑らかならば、<InlineMath math="\displaystyle E = \bigsqcup_pE_p" /> は、<InlineMath math="\Phi_\alpha" /> を局所自明化とするベクトル束の構造をただ1つもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> は第二可算なので、<InlineMath math="U_\alpha" /> に含まれる可算個の座標近傍 <InlineMath math="(V_i, \varphi_i)" /> で <InlineMath math="M" /> を覆える。<InlineMath math="\pi^{-1}(V_i)" /> に座標 <InlineMath math="e \mapsto (\varphi_i(\pi e), \Phi_{\alpha,\pi e}e)" /> を与える。像は <InlineMath math="\varphi_i(V_i) \times \mathbb{R}^k" /> で開集合、座標変換は</p>
                <BlockMath math="(x, v) \mapsto (\varphi_j\varphi_i^{-1}x,\ g_{\beta\alpha}v)" />
                <p>の形で滑らかである。異なるファイバーの2点は底空間の分離で、同じファイバーの2点は同じ座標で分離できる。Lemma 1.3-1 より多様体になり、<InlineMath math="\Phi_\alpha" /> は微分同相になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ベクトル束は、局所的には直積ですが、全体としてはねじれていることがあります。ねじれの情報は、重なりの上の変換関数にすべて含まれています。貼り合わせ方が、束の形を決めるのです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">切断</h2>

            <ContentBox type="definition" title="Definition 4.1-3 (切断と標構)">
                <p>滑らかな <InlineMath math="s : M \to E" /> で <InlineMath math="\pi \circ s = \mathrm{id}" /> となるものを、<InlineMath math="E" /> の<b>切断（section）</b>という。その全体を <InlineMath math="\Gamma(E)" /> と書く。開集合 <InlineMath math="U" /> 上の切断 <InlineMath math="s_1, \ldots, s_k" /> が各点でファイバーの基底をなすとき、<b>局所標構（local frame）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-3 (自明束の切断)">
                <p><InlineMath math="M \times \mathbb{R}^k" /> の切断は <InlineMath math="s(p) = (p, f(p))" /> の形で、滑らかな <InlineMath math="f : M \to \mathbb{R}^k" /> と同じものである。どの束にも、各点で零ベクトルをとる<b>零切断</b>がある。</p>
            </ContentBox>
            <p className="leading-relaxed">束が自明かどうかは、大域的な標構の有無で判定できます。</p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (自明性の判定)">
                <p>階数 <InlineMath math="k" /> のベクトル束が自明束と束同型であることは、<InlineMath math="M" /> 全体で定義された標構が存在することと同値である。束同型とは、ファイバーを保ちファイバーごとに線形な微分同相写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>同型があれば、自明束の標準基底の切断を移せばよい。逆に標構 <InlineMath math="s_i" /> があるとき、<InlineMath math="\displaystyle (p, v) \mapsto \sum v^is_i(p)" /> はファイバーごとに線形同型な滑らかな全単射である。局所自明化で見ると正則な行列値関数を掛ける写像なので、逆も滑らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">標構があれば、各ファイバーを同じ数ベクトル空間と同一視できます。2次元球面の接束のように、大域的な標構が存在しない束は、数多くあります。</p>
            <p className="leading-relaxed">束が自明かどうかは、見かけの作り方からは判断しにくいことがあります。切断の性質を調べることが、有効な判定の手段になります。</p>

            <p className="leading-relaxed">この判定を使うと、メビウス束のねじれが確かめられます。</p>

            <ContentBox type="example" title="Example 4.1-4 (メビウス束は自明でない)">
                <p>メビウス束の切断は、<InlineMath math="f(\theta + 2\pi) = -f(\theta)" /> を満たす関数 <InlineMath math="f" /> にあたる。中間値の定理より <InlineMath math="f" /> はどこかで <InlineMath math="0" /> になる。いたるところ <InlineMath math="0" /> でない切断がないので、Proposition 4.1-2 より自明でない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ゲージ理論の舞台">
                <p>物理学のゲージ理論では、電磁場や素粒子の場はベクトル束の切断で、ポテンシャルは束の上の接続で表されます。束の「ねじれ」は特性類という不変量で測られます。これらは微分幾何以降の話題です。</p>
            </ContentBox>
            <p className="leading-relaxed">これで、各点の線形代数を全体に広げる枠組みができました。次節では、最も基本的な例である接束と、その切断であるベクトル場を調べます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ベクトル束は、局所的に直積となるベクトル空間の族である（Definition 4.1-1）。</li>
                    <li>変換関数はコサイクル条件を満たし、逆に束を定める（Theorem 4.1-1）。</li>
                    <li>束が自明であることは、大域的な標構の存在と同値である（Proposition 4.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
