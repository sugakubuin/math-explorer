import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function StructuralStability() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">現実のモデルは、必ず近似を含んでいます。モデルの方程式を少し変えても、軌道の位相的な構造が変わらないとき、そのモデルは構造安定であるといいます。本節では、位相同値と構造安定性を定義し、双曲型の平衡点の局所構造安定性、円周上の流れの構造安定性を証明し、2次元の場合のポアンカレの特徴づけ（ペイショトの定理）を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">位相同値と構造安定性</h2>
            <p className="leading-relaxed">共役は、時間の進み方まで保つ強い同値ですが、軌道の形だけに着目すれば、より弱い同値で十分です。</p>

            <ContentBox type="definition" title="Definition 3.5-1 (位相同値)">
                <p>2つの流れ <InlineMath math="\varphi,\psi" /> が、<b>位相同値（topologically equivalent）</b>であるとは、同相写像 <InlineMath math="h" /> が存在して、<InlineMath math="h" /> が <InlineMath math="\varphi" /> の軌道を <InlineMath math="\psi" /> の軌道に、時間の向きを保って写すことをいう。時間の進む速さは保たなくてよい。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (周期の違う回転)">
                <p><InlineMath math="\dot x = -y,\ \dot y = x" /> と <InlineMath math="\dot x = -2y,\ \dot y = 2x" /> は、軌道が同じ同心円で、向きも同じなので、恒等写像によって位相同値である。しかし周期は <InlineMath math="2\pi" /> と <InlineMath math="\pi" /> で異なるので、周期点の最小周期を保つ共役にはならない。</p>
            </ContentBox>
            <p className="leading-relaxed">ベクトル場の空間に、摂動の大きさを測る位相を入れます。</p>

            <ContentBox type="definition" title="Definition 3.5-2 (構造安定)">
                <p>コンパクト多様体 <InlineMath math="M" /> 上の <InlineMath math="C^1" /> 級のベクトル場の全体 <InlineMath math="\mathfrak{X}^1(M)" /> に、<InlineMath math="C^1" /> ノルム <InlineMath math="\|f\|_{C^1} = \sup(|f|+|Df|)" /> から定まる位相を入れる。<InlineMath math="f\in\mathfrak{X}^1(M)" /> が<b>構造安定（structurally stable）</b>であるとは、<InlineMath math="f" /> の近傍 <InlineMath math="\mathcal{U}" /> があって、任意の <InlineMath math="g\in\mathcal{U}" /> の流れが <InlineMath math="f" /> の流れと位相同値であることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-2 (中心は構造安定でない)">
                <p><InlineMath math="\dot x = -y,\ \dot y = x" /> を、<InlineMath math="g_\varepsilon : \dot x = -y+\varepsilon x,\ \dot y = x+\varepsilon y" /> で摂動する。<InlineMath math="g_\varepsilon" /> は <InlineMath math="f" /> に <InlineMath math="C^1" /> ノルムで <InlineMath math="|\varepsilon|\sqrt2" /> しか違わないが、極座標で <InlineMath math="\dot r = \varepsilon r" /> となる。<InlineMath math="\varepsilon>0" /> では軌道は原点から渦を巻いて遠ざかり、<InlineMath math="\varepsilon<0" /> では原点に巻きつく。閉軌道がなくなるので、元の系と位相同値でない。したがって、中心を含むベクトル場は構造安定でない（コンパクト多様体の場合も、中心の近傍で同様の摂動をとればよい）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双曲型平衡点と円周上の流れ</h2>
            <p className="leading-relaxed">双曲型平衡点については、局所的な構造安定性が、これまでの結果から従います。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (双曲型平衡点の局所構造安定性)">
                <p><InlineMath math="p" /> を、<InlineMath math="C^1" /> 級のベクトル場 <InlineMath math="f" /> の双曲型平衡点とする。<InlineMath math="p" /> の近傍 <InlineMath math="N" /> と、<InlineMath math="f" /> の <InlineMath math="C^1" /> 近傍 <InlineMath math="\mathcal{U}" /> があって、任意の <InlineMath math="g\in\mathcal{U}" /> は、<InlineMath math="N" /> にただ1つの平衡点 <InlineMath math="q" /> をもち、<InlineMath math="q" /> は双曲型で、<InlineMath math="f" /> の <InlineMath math="p" /> の近傍と <InlineMath math="g" /> の <InlineMath math="q" /> の近傍の軌道が、位相同値となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g" /> を、パラメータ <InlineMath math="\mu" /> を含む族 <InlineMath math="f_\mu = f+\mu(g-f)" />（<InlineMath math="0\le\mu\le1" />）に埋め込んで、Proposition 3.2-1 を適用する。すなわち、<InlineMath math="C^1" /> 近傍 <InlineMath math="\mathcal{U}" /> を十分小さくとれば、<InlineMath math="Df(p)" /> の可逆性と固有値の実部の符号が保たれ、<InlineMath math="N" /> に一意な平衡点 <InlineMath math="q" /> が存在して双曲型となり、不安定次元も等しい。Corollary 3.4-1 により、<InlineMath math="f" /> の <InlineMath math="p" /> の近傍と <InlineMath math="g" /> の <InlineMath math="q" /> の近傍は、時間の向きを保つ同相写像で軌道を軌道に写せる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">大域的な構造安定性が簡単に証明できる最初の例は、円周上の流れです。</p>

            <ContentBox type="proposition" title="Proposition 3.5-1 (円周上の流れの構造安定性)">
                <p><InlineMath math="S^1" /> 上の <InlineMath math="C^1" /> 級のベクトル場 <InlineMath math="f" /> が、零点をもたない、または、その零点がすべて非退化（<InlineMath math="f'\ne0" />）であるならば、<InlineMath math="f" /> は構造安定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>非退化な零点は孤立し、<InlineMath math="S^1" /> はコンパクトなので零点は有限個 <InlineMath math="p_1,\ldots,p_m" /> である。各 <InlineMath math="p_i" /> の小さな近傍 <InlineMath math="N_i" /> の外では <InlineMath math="|f|\ge c>0" /> である。<InlineMath math="g" /> が <InlineMath math="\|g-f\|_{C^1}<c'" />（<InlineMath math="c'" /> を十分小さくとる）を満たせば、<InlineMath math="N_i" /> の外で <InlineMath math="g" /> は <InlineMath math="f" /> と同じ符号をもち零点がない。各 <InlineMath math="N_i" /> には、Proposition 3.2-1 により、<InlineMath math="g" /> の零点がただ1つあり、<InlineMath math="g'" /> の符号は <InlineMath math="f'" /> と同じである。</p>
                <p>よって <InlineMath math="g" /> の零点は <InlineMath math="q_1,\ldots,q_m" /> で、隣り合う零点の間の開区間上で、<InlineMath math="g" /> と <InlineMath math="f" /> の符号は同じ（軌道の向きが同じ）である。零点を <InlineMath math="p_i\mapsto q_i" /> と対応させ、区間の間では、軌道を保つ向きを保つ同相写像を任意に定めれば、<InlineMath math="S^1" /> 全体の位相同値を与える同相写像が得られる。零点をもたない場合は、<InlineMath math="g" /> も零点をもたず、どちらも円周全体が1つの周期軌道なので、位相同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">構造安定な例と、そうでない例を、具体的に確かめます。</p>

            <ContentBox type="example" title="Example 3.5-3 (構造安定な例と、そうでない例)">
                <p><InlineMath math="f(\theta) = \sin\theta" /> の零点は <InlineMath math="0,\pi" /> で、<InlineMath math="f'(0) = 1>0" />（湧点）、<InlineMath math="f'(\pi) = -1<0" />（沈点）であり、いずれも非退化なので、構造安定である。一方 <InlineMath math="f(\theta) = 1-\cos\theta" /> は、<InlineMath math="\theta = 0" /> のみに零点をもち、<InlineMath math="f'(0) = 0" /> で退化している。摂動 <InlineMath math="f_\varepsilon = f+\varepsilon" /> は、<InlineMath math="\varepsilon>0" /> では零点をもたず、<InlineMath math="\varepsilon<0" /> では、<InlineMath math="1-\cos\theta = -\varepsilon" /> の2つの零点をもつ。零点の個数が違うので、<InlineMath math="f" /> は構造安定でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2次元の構造安定性</h2>
            <p className="leading-relaxed">コンパクトな2次元多様体上では、構造安定なベクトル場が完全に特徴づけられています。</p>

            <ContentBox type="theorem" title="Theorem 3.5-2 (ペイショトの定理)">
                <p><InlineMath math="M" /> をコンパクトで向きづけ可能な2次元多様体とする。<InlineMath math="M" /> 上の <InlineMath math="C^1" /> 級のベクトル場 <InlineMath math="f" /> が構造安定であるための必要十分条件は、次の3つが成り立つことである。</p>
                <p>(1) 平衡点と周期軌道は、有限個で、すべて双曲型である。</p>
                <p>(2) 鞍点の安定多様体と不安定多様体は交わらない（鞍点を結ぶ軌道がない）。</p>
                <p>(3) 非遊走集合は、平衡点と周期軌道だけからなる。</p>
                <p>さらに、構造安定なベクトル場の全体は、<InlineMath math="\mathfrak{X}^1(M)" /> で、開かつ稠密である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>必要性の骨格は次のとおりである。非双曲型の平衡点や周期軌道は、摂動により消えたり、数が変わったりするので、構造安定でない（Example 3.5-3 と同様）。鞍点を結ぶ軌道があれば、摂動でそれを壊すことができ、軌道の接続関係が変わる。十分性は、双曲型の特異点・周期軌道の近傍での局所的な共役（Theorem 3.5-1 と、第6章で扱う周期軌道の近傍での共役）を、軌道の接続を保つように貼り合わせることで得る。稠密性は、ポアンカレ＝ベンディクソン型の議論により、任意のベクトル場を、これらの条件を満たすように摂動する閉補題（<InlineMath math="C^1" /> 閉補題）に基づく。これらの詳細は、この教材の範囲外である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理から、2次元では、「ほとんどすべての」ベクトル場が構造安定であり、非双曲型の構造は例外的であることがわかります。</p>

            <ContentBox type="remark" title="高次元での構造安定性とカオス">
                <p>3次元以上では、構造安定な系の全体は稠密でないことが知られています（スメールの例など）。構造安定性の鍵は双曲性で、スメールの馬蹄（ばてい、第7章）をもつ系や、アノソフ微分同相写像（たとえばトーラス上の行列 <InlineMath math="\begin{pmatrix}2&1\\1&1\end{pmatrix}" /> から定まる写像）は構造安定です。一方、第6章で扱うホモクリニック接触のような構造は、摂動で壊れ、近くに無数の異なる型の系が現れます。このため、高次元のカオス的な系の分類は、2次元の場合のようには完結しません。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>構造安定性は、<InlineMath math="C^1" /> 近傍の系がすべて位相同値であることである（Definition 3.5-1、Definition 3.5-2）。</li>
                    <li>双曲型平衡点は局所構造安定で、円周上の流れは零点が非退化なら構造安定である（Theorem 3.5-1、Proposition 3.5-1）。</li>
                    <li>コンパクト曲面上では、構造安定性は双曲性と鞍点の非接続で特徴づけられ、その全体は稠密である（Theorem 3.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
