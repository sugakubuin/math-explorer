import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1bb } from '../figures/Figures';

export default function WagnerTheoremAndMinors() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">辺を長くする細分とは反対に、辺を縮めて両端を1点にまとめる操作も考えられます。地図で、隣り合う2つの国を合併する操作にあたります。</p>

            <p className="leading-relaxed">この操作でも、平面に描けるという性質は保たれます。そこで、削除と縮約で得られるグラフを「小さい版」と考えると、平面性がすっきりと特徴づけられます。</p>

            <p className="leading-relaxed">この節では、その考え方と定理を紹介します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マイナー</h2>

            <p className="leading-relaxed">縮約を加えた「含まれる」関係を定めます。</p>

            <ContentBox type="definition" title="Definition 6.5-1 (辺の縮約とマイナー)">
                <p>辺 <InlineMath math="e = uv" /> の両端を1つの頂点 <InlineMath math="w" /> にまとめ、<InlineMath math="u" /> か <InlineMath math="v" /> に隣接していた頂点を <InlineMath math="w" /> に隣接させる操作を <InlineMath math="e" /> の<b>縮約</b>（contraction）といい、得られるグラフを <InlineMath math="G / e" /> と書く。生じるループと多重辺は除く。<InlineMath math="G" /> の部分グラフから縮約を何回か行って <InlineMath math="H" />（と同型なグラフ）が得られるとき、<InlineMath math="H" /> を <InlineMath math="G" /> の<b>マイナー</b>（minor）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-1 (縮約で小さくする)">
                <p><InlineMath math="K_5" /> の辺を1本縮約すると、まとめた頂点は他の3頂点すべてに隣接し、多重辺を除くと <InlineMath math="K_4" /> になる。よって <InlineMath math="K_4" /> は <InlineMath math="K_5" /> のマイナーである。</p>
            </ContentBox>

            <p className="leading-relaxed">細分を含むならば、マイナーとしても含みます。細分でできた道の辺を縮約すれば、元の辺に戻るからです。逆は一般には成り立ちません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ワグナーの定理</h2>

            <p className="leading-relaxed">まず、マイナーをとる操作が平面性を壊さないことを確かめます。</p>

            <ContentBox type="lemma" title="Lemma 6.5-1 (マイナーと平面性)">
                <p>平面的グラフのマイナーは平面的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>辺や頂点を除いても、残りの埋め込みは交差を持たない。縮約 <InlineMath math="G/e" /> では、<InlineMath math="G" /> の平面埋め込みで辺 <InlineMath math="e = uv" /> の折れ線の近くを考える。<InlineMath math="v" /> に接続する辺を、<InlineMath math="e" /> のすぐそばに沿って <InlineMath math="u" /> まで延ばすと、他の線と交わらずに <InlineMath math="u" /> に集められる。これは <InlineMath math="G/e" /> の埋め込みである（重なった辺は1本を残して除く）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題と、前の節の定理を合わせると、次の言い換えが得られます。</p>

            <ContentBox type="theorem" title="Theorem 6.5-1 (ワグナーの定理)">
                <p>グラフ <InlineMath math="G" /> が平面的であることと、<InlineMath math="G" /> が <InlineMath math="K_5" /> も <InlineMath math="K_{3,3}" /> もマイナーに持たないことは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> が平面的で <InlineMath math="K_5" /> か <InlineMath math="K_{3,3}" /> をマイナーに持てば、補題によりそれが平面的になり、矛盾する。</p>
                <p className="mt-2">逆に <InlineMath math="G" /> が平面的でないとする。クラトフスキーの定理より、<InlineMath math="G" /> は <InlineMath math="K_5" /> か <InlineMath math="K_{3,3}" /> の細分を部分グラフに持つ。細分の道を縮約すると元のグラフになるので、<InlineMath math="G" /> はそのマイナーを持つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 6.5-1" caption={<>辺の縮約。赤い辺の両端を1点にまとめると、残りの辺はその点に集まる</>}>
                <FigA1bb />
            </Figure>

            <ContentBox type="example" title="Example 6.5-2 (ペテルセングラフの縮約)">
                <p>ペテルセングラフの5本の辺 <InlineMath math="u_i v_i" /> をすべて縮約すると、5頂点が残る。外側の5角形と内側の星形の辺を合わせると、5頂点のすべての組が隣接するので、<InlineMath math="K_5" /> になる。よって <InlineMath math="K_5" /> はペテルセングラフのマイナーである。</p>
            </ContentBox>

            <p className="leading-relaxed">この例では、細分としては含まれない <InlineMath math="K_5" /> が、マイナーとしては含まれています。2つの「含まれる」は異なる概念だということが分かります。</p>

            <ContentBox type="remark" title="グラフマイナー定理">
                <p>マイナーをとっても保たれる性質は、有限個の「禁止マイナー」で特徴づけられます。これはロバートソンとシーモアが長い一連の論文で証明した定理です。平面性の禁止マイナーが <InlineMath math="K_5" /> と <InlineMath math="K_{3,3}" /> の2つであるというワグナーの定理は、その最も古典的な例です。</p>
            </ContentBox>

            <p className="leading-relaxed">縮約と削除の2つの操作は、彩色の章でも現れます。</p>

            <p className="leading-relaxed">マイナーの考え方は、平面性以外にも使えます。森は、三角形をマイナーに持たないグラフとして特徴づけられます。閉路があれば、その辺を縮約して三角形にできるからです。</p>

            <p className="leading-relaxed">細分による特徴づけと、マイナーによる特徴づけは、同じことを別の角度から述べています。証明では、扱いやすい方を選びます。縮約は頂点の個数を減らすので、頂点数の帰納法と相性がよいという利点があります。</p>

            <p className="leading-relaxed">マイナーは、彩色の理論の未解決問題にも現れます。</p>

            <p className="leading-relaxed">次の章では、隣り合う頂点に異なる色を塗る問題を考えます。</p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>削除と縮約で得られるグラフをマイナーという</li>
                    <li>平面的グラフのマイナーは平面的である</li>
                    <li>平面的であることは、<InlineMath math="K_5" /> と <InlineMath math="K_{3,3}" /> をマイナーに持たないことと同値である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
